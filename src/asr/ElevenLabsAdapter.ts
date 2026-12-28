import * as fs from "node:fs";
import * as path from "node:path";
import { Effect } from "effect";
import type { AsrAdapter } from "./types.js";
import { AsrExecutionError } from "../errors.js";
import { fetchWithRetry } from "../utils/http.js";
import type { AsrModelOptions } from "../schemas/config.js";

/**
 * ElevenLabs Scribe (batch speech-to-text).
 */
export class ElevenLabsAdapter implements AsrAdapter {
  readonly provider = "elevenlabs";

  constructor(
    public readonly modelId: string,
    public readonly displayName: string,
    private readonly modelName = "scribe_v3",
    private readonly apiKey = process.env["ELEVENLABS_API_KEY"],
    private readonly endpoint = "https://api.elevenlabs.io/v1/speech-to-text",
    private readonly options: AsrModelOptions = {},
  ) {}

  private get language(): string {
    return this.options.language ?? "ja";
  }

  /**
   * Off unless asked for: event tags are written into the transcript text
   * itself, where the judge would read them as words the speaker never said.
   */
  private get tagAudioEvents(): boolean {
    return this.options.tagAudioEvents ?? false;
  }

  get parameters(): Readonly<Record<string, unknown>> {
    return {
      model_id: this.modelName,
      endpoint: this.endpoint,
      language_code: this.language,
      tag_audio_events: this.tagAudioEvents,
      temperature: this.options.temperature ?? "provider default",
      keyterms: this.options.keywords ?? "(none)",
    };
  }

  transcribe(audioFullPath: string, sampleId: string) {
    return Effect.gen(this, function* () {
      if (!this.apiKey) {
        return yield* Effect.fail(
          new AsrExecutionError({
            modelId: this.modelId,
            sampleId,
            message: "ELEVENLABS_API_KEY is not set in environment or config",
          }),
        );
      }

      if (!fs.existsSync(audioFullPath)) {
        return yield* Effect.fail(
          new AsrExecutionError({
            modelId: this.modelId,
            sampleId,
            message: `Audio file does not exist at ${audioFullPath}`,
          }),
        );
      }

      const apiKey = this.apiKey;
      const formData = new FormData();
      formData.append(
        "file",
        new Blob([fs.readFileSync(audioFullPath)]),
        path.basename(audioFullPath),
      );
      formData.append("model_id", this.modelName);
      formData.append("language_code", this.language);
      formData.append("tag_audio_events", String(this.tagAudioEvents));
      if (this.options.temperature !== undefined) {
        formData.append("temperature", String(this.options.temperature));
      }
      for (const keyword of this.options.keywords ?? []) {
        formData.append("keyterms", keyword);
      }

      const startTime = Date.now();

      const response = yield* Effect.tryPromise({
        try: async () => {
          const res = await fetchWithRetry(this.endpoint, {
            method: "POST",
            headers: { "xi-api-key": apiKey },
            body: formData,
          });
          if (!res.ok) {
            const errText = await res.text();
            throw new Error(`ElevenLabs API returned ${res.status}: ${errText}`);
          }
          return (await res.json()) as { text?: string };
        },
        catch: (err) =>
          new AsrExecutionError({
            modelId: this.modelId,
            sampleId,
            message: `ElevenLabs request failed: ${String(err)}`,
            cause: err,
          }),
      });

      const latencyMs = Date.now() - startTime;
      return { hypothesis: response.text?.trim() ?? "", latencyMs };
    });
  }
}
