# Japanese voice-journal ASR benchmark

Transcription engines compared on unscripted Japanese voice-journal audio - mostly single-speaker dictation, with some conversational passages. Aggregate results only: the corpus behind these numbers is private and is not part of this repository.

- **Samples**: 122
- **Audio per model**: 3h 5m
- **Judge**: `gpt-5.6-luna`, temperature `0`, reasoning effort `low`
- **Score**: Proper-noun F1 and Proposition F-beta, weighted proper_noun_f1 0.3, proposition_quality 0.7

## Leaderboard

| # | Model | Overall | 95% CI | Proper-noun F1 | Proposition recall | Proposition precision | Proposition F-beta | RTF | Latency p50 / p95 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | **Gemini 4 Hydrogen** | **78.6%** | [74.2, 82.4] | 65.5% | 89.4% | 86.1% | 86.5% | 0.41x | 23364 / 123970 ms |
| 2 | **Gemini 4 Hydrogen (low thinking)** | **77.5%** | [73.0, 81.7] | 63.1% | 88.6% | 88.8% | 86.4% | 0.05x | 4555 / 7412 ms |
| 3 | **Gemini 3.8 Flash** | **76.1%** | [71.5, 80.4] | 62.8% | 87.5% | 83.8% | 84.4% | 0.06x | 4669 / 13292 ms |
| 4 | **Cohere Transcribe 2 (MLX)** | **72.1%** | [67.7, 76.1] | 49.7% | 84.7% | 85.9% | 83.6% | 0.04x | 2548 / 6657 ms |
| 5 | **ElevenLabs Scribe v2** | **71.3%** | [66.7, 75.5] | 50.6% | 84.1% | 80.1% | 81.7% | 0.02x | 1581 / 4237 ms |
| 6 | **Gemini 3.8 Flash (no thinking)** | **71.1%** | [65.8, 76.3] | 58.6% | 81.0% | 80.7% | 78.7% | 0.04x | 2997 / 7793 ms |
| 7 | **Qwen3.8-Omni-Flash** | **70.8%** | [66.5, 75.0] | 53.7% | 81.8% | 80.7% | 80.5% | 0.17x | 12226 / 35215 ms |
| 8 | **ElevenLabs Scribe v3** | **70.6%** | [66.2, 74.7] | 49.5% | 83.5% | 82.3% | 81.8% | 0.02x | 1749 / 5213 ms |
| 9 | **Gemini Transcribe 1** | **70.5%** | [66.1, 75.0] | 55.9% | 78.9% | 82.1% | 79.1% | 0.01x | 1317 / 2222 ms |
| 10 | **Qwen3.8-Omni-Flash (no thinking)** | **69.8%** | [65.6, 73.9] | 48.4% | 82.2% | 82.7% | 81.1% | 0.06x | 4364 / 10384 ms |
| 11 | **Gemini 3.5 Transcribe** | **69.2%** | [64.7, 73.6] | 52.8% | 79.1% | 78.8% | 78.4% | 0.03x | 2305 / 3923 ms |
| 12 | **Cohere Transcribe 2 Nano (MLX)** | **68.6%** | [64.4, 72.7] | 46.0% | 80.2% | 83.0% | 80.2% | 0.01x | 936 / 4333 ms |
| 13 | **Meta Muse Voice Transcribe** | **68.4%** | [64.7, 72.0] | 40.1% | 81.2% | 86.1% | 82.1% | 0.16x | 11810 / 35877 ms |
| 14 | **Apple SpeechTranscriber** | **68.4%** | [64.4, 72.1] | 41.1% | 80.8% | 87.6% | 82.0% | 0.01x | 614 / 1459 ms |
| 15 | **Groq Whisper large-v3** | **66.4%** | [62.2, 70.5] | 47.3% | 78.7% | 79.4% | 77.9% | 0.12x | 1291 / 67733 ms |
| 16 | **Qwen3-ASR 1.7B (MLX, 8-bit)** | **63.2%** | [58.9, 67.2] | 34.1% | 78.6% | 81.4% | 77.6% | 0.12x | 3705 / 33939 ms |
| 17 | **Grok Voice Transcribe 2.0** | **63.2%** | [58.4, 67.8] | 46.2% | 72.6% | 77.5% | 73.1% | 0.02x | 1811 / 4875 ms |
| 18 | **Qwen3-ASR 0.6B (MLX, 8-bit)** | **57.8%** | [53.1, 62.3] | 34.4% | 71.6% | 75.4% | 71.1% | 0.05x | 1885 / 7333 ms |
| 19 | **Apple DictationTranscriber** | **57.1%** | [52.1, 62.1] | 44.0% | 62.7% | 78.6% | 66.0% | 0.03x | 2402 / 7585 ms |
| 20 | **Grok Voice Transcribe 1.0** | **49.6%** | [44.8, 54.5] | 23.6% | 61.7% | 70.2% | 62.5% | 0.02x | 1142 / 3398 ms |

![Price versus score](charts/price-performance.svg)

_Models without a calculable ASR price are excluded from the price/performance chart and frontier._

_Left out of all three charts so that their scale stays readable: Gemini 4 Hydrogen. Every table on this page includes it._

![Speed versus score](charts/speed-performance.svg)

_Apple transcription runs on-device, so its RTF can vary with host hardware, OS, and installed speech-model assets; the measured host is recorded in Experiment Conditions._

![Score by axis](charts/score-breakdown.svg)

## Is the ranking real?

| Model A | Model B | Δ | 95% CI | Adjusted CI | Verdict |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Gemini 4 Hydrogen | Gemini 4 Hydrogen (low thinking) | +1.1pp | [-0.4, +2.7] | [-1.7, +4.6] | ➖ |
| Gemini 4 Hydrogen | Gemini 3.8 Flash | +2.4pp | [-0.5, +5.3] | [-3.2, +7.0] | ➖ |
| Gemini 4 Hydrogen | Cohere Transcribe 2 (MLX) | +6.5pp | [+4.0, +9.1] | [+1.4, +10.8] | ✅ |
| Gemini 4 Hydrogen | ElevenLabs Scribe v2 | +7.3pp | [+4.9, +9.7] | [+3.7, +13.5] | ✅ |
| Gemini 4 Hydrogen | Gemini 3.8 Flash (no thinking) | +7.5pp | [+3.4, +11.8] | [+0.0, +16.6] | 🔸 |
| Gemini 4 Hydrogen | Qwen3.8-Omni-Flash | +7.8pp | [+4.6, +11.0] | [+1.7, +13.8] | ✅ |
| Gemini 4 Hydrogen | ElevenLabs Scribe v3 | +8.0pp | [+5.5, +10.7] | [+3.9, +13.4] | ✅ |
| Gemini 4 Hydrogen | Gemini Transcribe 1 | +8.0pp | [+5.1, +11.1] | [+2.8, +13.9] | ✅ |
| Gemini 4 Hydrogen | Qwen3.8-Omni-Flash (no thinking) | +8.7pp | [+5.6, +11.7] | [+3.8, +13.6] | ✅ |
| Gemini 4 Hydrogen | Gemini 3.5 Transcribe | +9.4pp | [+6.4, +12.5] | [+3.5, +15.5] | ✅ |
| Gemini 4 Hydrogen | Cohere Transcribe 2 Nano (MLX) | +10.0pp | [+7.1, +12.8] | [+4.8, +15.0] | ✅ |
| Gemini 4 Hydrogen | Meta Muse Voice Transcribe | +10.2pp | [+6.7, +13.7] | [+4.0, +15.9] | ✅ |
| Gemini 4 Hydrogen | Apple SpeechTranscriber | +10.2pp | [+7.1, +13.2] | [+3.9, +15.6] | ✅ |
| Gemini 4 Hydrogen | Groq Whisper large-v3 | +12.2pp | [+8.9, +15.5] | [+6.2, +18.8] | ✅ |
| Gemini 4 Hydrogen | Qwen3-ASR 1.7B (MLX, 8-bit) | +15.4pp | [+12.6, +18.3] | [+10.7, +21.3] | ✅ |
| Gemini 4 Hydrogen | Grok Voice Transcribe 2.0 | +15.3pp | [+11.0, +19.7] | [+7.1, +23.0] | ✅ |
| Gemini 4 Hydrogen | Qwen3-ASR 0.6B (MLX, 8-bit) | +20.8pp | [+17.4, +24.5] | [+14.9, +27.3] | ✅ |
| Gemini 4 Hydrogen | Apple DictationTranscriber | +21.5pp | [+17.2, +25.7] | [+13.2, +29.3] | ✅ |
| Gemini 4 Hydrogen | Grok Voice Transcribe 1.0 | +28.9pp | [+25.1, +33.1] | [+21.6, +36.3] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Gemini 3.8 Flash | +1.4pp | [-1.6, +4.2] | [-3.7, +6.2] | ➖ |
| Gemini 4 Hydrogen (low thinking) | Cohere Transcribe 2 (MLX) | +5.4pp | [+3.0, +8.0] | [-0.1, +9.6] | 🔸 |
| Gemini 4 Hydrogen (low thinking) | ElevenLabs Scribe v2 | +6.2pp | [+3.8, +8.5] | [+1.8, +12.0] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Gemini 3.8 Flash (no thinking) | +6.4pp | [+2.4, +10.6] | [-1.3, +14.6] | 🔸 |
| Gemini 4 Hydrogen (low thinking) | Qwen3.8-Omni-Flash | +6.7pp | [+3.5, +9.8] | [+1.5, +11.8] | ✅ |
| Gemini 4 Hydrogen (low thinking) | ElevenLabs Scribe v3 | +6.9pp | [+4.6, +9.4] | [+3.3, +11.5] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Gemini Transcribe 1 | +7.0pp | [+4.2, +9.8] | [+0.8, +12.4] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Qwen3.8-Omni-Flash (no thinking) | +7.7pp | [+4.8, +10.4] | [+2.4, +12.1] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Gemini 3.5 Transcribe | +8.3pp | [+5.3, +11.3] | [+2.9, +14.4] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Cohere Transcribe 2 Nano (MLX) | +8.9pp | [+6.0, +11.7] | [+3.6, +13.4] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Meta Muse Voice Transcribe | +9.1pp | [+5.6, +12.5] | [+3.0, +15.0] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Apple SpeechTranscriber | +9.1pp | [+5.9, +12.3] | [+2.4, +14.6] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Groq Whisper large-v3 | +11.1pp | [+7.8, +14.3] | [+5.3, +17.6] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Qwen3-ASR 1.7B (MLX, 8-bit) | +14.3pp | [+11.4, +17.3] | [+9.5, +19.3] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Grok Voice Transcribe 2.0 | +14.3pp | [+9.8, +18.7] | [+6.6, +22.0] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Qwen3-ASR 0.6B (MLX, 8-bit) | +19.7pp | [+16.3, +23.6] | [+13.8, +26.3] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Apple DictationTranscriber | +20.4pp | [+16.1, +24.6] | [+12.0, +28.0] | ✅ |
| Gemini 4 Hydrogen (low thinking) | Grok Voice Transcribe 1.0 | +27.9pp | [+24.1, +31.9] | [+20.1, +34.6] | ✅ |
| Gemini 3.8 Flash | Cohere Transcribe 2 (MLX) | +4.1pp | [+1.1, +7.1] | [-0.7, +9.6] | 🔸 |
| Gemini 3.8 Flash | ElevenLabs Scribe v2 | +4.8pp | [+1.7, +8.1] | [-1.2, +10.4] | 🔸 |
| Gemini 3.8 Flash | Gemini 3.8 Flash (no thinking) | +5.0pp | [+1.5, +8.9] | [-0.6, +13.1] | 🔸 |
| Gemini 3.8 Flash | Qwen3.8-Omni-Flash | +5.3pp | [+1.5, +9.3] | [-2.9, +11.9] | 🔸 |
| Gemini 3.8 Flash | ElevenLabs Scribe v3 | +5.5pp | [+2.3, +8.8] | [+0.0, +11.6] | 🔸 |
| Gemini 3.8 Flash | Gemini Transcribe 1 | +5.6pp | [+2.4, +8.8] | [+0.0, +11.2] | 🔸 |
| Gemini 3.8 Flash | Qwen3.8-Omni-Flash (no thinking) | +6.3pp | [+2.5, +9.9] | [-0.1, +12.3] | 🔸 |
| Gemini 3.8 Flash | Gemini 3.5 Transcribe | +6.9pp | [+3.4, +10.5] | [-0.4, +13.1] | 🔸 |
| Gemini 3.8 Flash | Cohere Transcribe 2 Nano (MLX) | +7.5pp | [+4.0, +11.0] | [+1.8, +14.7] | ✅ |
| Gemini 3.8 Flash | Meta Muse Voice Transcribe | +7.8pp | [+3.8, +11.4] | [-0.9, +14.3] | 🔸 |
| Gemini 3.8 Flash | Apple SpeechTranscriber | +7.8pp | [+4.0, +11.6] | [+0.4, +14.8] | ✅ |
| Gemini 3.8 Flash | Groq Whisper large-v3 | +9.8pp | [+6.1, +13.3] | [+3.4, +16.1] | ✅ |
| Gemini 3.8 Flash | Qwen3-ASR 1.7B (MLX, 8-bit) | +12.9pp | [+9.6, +16.3] | [+7.2, +18.5] | ✅ |
| Gemini 3.8 Flash | Grok Voice Transcribe 2.0 | +12.9pp | [+8.4, +17.6] | [+3.8, +21.4] | ✅ |
| Gemini 3.8 Flash | Qwen3-ASR 0.6B (MLX, 8-bit) | +18.4pp | [+14.4, +22.5] | [+11.9, +26.1] | ✅ |
| Gemini 3.8 Flash | Apple DictationTranscriber | +19.0pp | [+14.9, +23.2] | [+10.6, +26.3] | ✅ |
| Gemini 3.8 Flash | Grok Voice Transcribe 1.0 | +26.5pp | [+22.6, +30.7] | [+19.6, +34.0] | ✅ |
| Cohere Transcribe 2 (MLX) | ElevenLabs Scribe v2 | +0.8pp | [-2.0, +3.6] | [-3.7, +6.8] | ➖ |
| Cohere Transcribe 2 (MLX) | Gemini 3.8 Flash (no thinking) | +1.0pp | [-2.8, +4.9] | [-6.2, +8.4] | ➖ |
| Cohere Transcribe 2 (MLX) | Qwen3.8-Omni-Flash | +1.3pp | [-1.9, +4.5] | [-4.1, +7.9] | ➖ |
| Cohere Transcribe 2 (MLX) | ElevenLabs Scribe v3 | +1.5pp | [-1.3, +4.4] | [-3.4, +8.1] | ➖ |
| Cohere Transcribe 2 (MLX) | Gemini Transcribe 1 | +1.5pp | [-1.3, +4.3] | [-4.0, +6.4] | ➖ |
| Cohere Transcribe 2 (MLX) | Qwen3.8-Omni-Flash (no thinking) | +2.2pp | [-1.1, +5.2] | [-3.1, +7.3] | ➖ |
| Cohere Transcribe 2 (MLX) | Gemini 3.5 Transcribe | +2.9pp | [-0.1, +5.9] | [-3.0, +7.7] | ➖ |
| Cohere Transcribe 2 (MLX) | Cohere Transcribe 2 Nano (MLX) | +3.4pp | [+1.3, +5.5] | [-0.8, +7.3] | 🔸 |
| Cohere Transcribe 2 (MLX) | Meta Muse Voice Transcribe | +3.7pp | [+0.4, +6.8] | [-3.2, +9.0] | 🔸 |
| Cohere Transcribe 2 (MLX) | Apple SpeechTranscriber | +3.7pp | [+0.6, +6.7] | [-1.9, +9.3] | 🔸 |
| Cohere Transcribe 2 (MLX) | Groq Whisper large-v3 | +5.7pp | [+2.3, +8.9] | [-0.1, +11.4] | 🔸 |
| Cohere Transcribe 2 (MLX) | Qwen3-ASR 1.7B (MLX, 8-bit) | +8.9pp | [+6.1, +11.7] | [+3.3, +13.7] | ✅ |
| Cohere Transcribe 2 (MLX) | Grok Voice Transcribe 2.0 | +8.8pp | [+4.9, +12.9] | [+1.9, +15.4] | ✅ |
| Cohere Transcribe 2 (MLX) | Qwen3-ASR 0.6B (MLX, 8-bit) | +14.3pp | [+11.0, +17.8] | [+8.3, +20.3] | ✅ |
| Cohere Transcribe 2 (MLX) | Apple DictationTranscriber | +15.0pp | [+11.4, +18.6] | [+8.1, +22.1] | ✅ |
| Cohere Transcribe 2 (MLX) | Grok Voice Transcribe 1.0 | +22.4pp | [+18.8, +26.2] | [+16.6, +29.7] | ✅ |
| ElevenLabs Scribe v2 | Gemini 3.8 Flash (no thinking) | +0.2pp | [-4.0, +4.4] | [-7.7, +9.3] | ➖ |
| ElevenLabs Scribe v2 | Qwen3.8-Omni-Flash | +0.5pp | [-2.6, +3.6] | [-5.6, +6.4] | ➖ |
| ElevenLabs Scribe v2 | ElevenLabs Scribe v3 | +0.7pp | [-1.4, +3.0] | [-2.7, +5.6] | ➖ |
| ElevenLabs Scribe v2 | Gemini Transcribe 1 | +0.8pp | [-1.9, +3.6] | [-4.5, +5.8] | ➖ |
| ElevenLabs Scribe v2 | Qwen3.8-Omni-Flash (no thinking) | +1.5pp | [-1.7, +4.5] | [-4.9, +6.5] | ➖ |
| ElevenLabs Scribe v2 | Gemini 3.5 Transcribe | +2.1pp | [-0.6, +5.0] | [-2.2, +7.8] | ➖ |
| ElevenLabs Scribe v2 | Cohere Transcribe 2 Nano (MLX) | +2.7pp | [-0.3, +5.7] | [-3.6, +8.0] | ➖ |
| ElevenLabs Scribe v2 | Meta Muse Voice Transcribe | +2.9pp | [-0.6, +6.2] | [-4.2, +8.8] | ➖ |
| ElevenLabs Scribe v2 | Apple SpeechTranscriber | +2.9pp | [-0.4, +6.3] | [-3.4, +8.5] | ➖ |
| ElevenLabs Scribe v2 | Groq Whisper large-v3 | +4.9pp | [+1.7, +8.1] | [-1.9, +10.8] | 🔸 |
| ElevenLabs Scribe v2 | Qwen3-ASR 1.7B (MLX, 8-bit) | +8.1pp | [+5.5, +11.1] | [+2.4, +12.9] | ✅ |
| ElevenLabs Scribe v2 | Grok Voice Transcribe 2.0 | +8.1pp | [+4.3, +12.1] | [+1.2, +14.5] | ✅ |
| ElevenLabs Scribe v2 | Qwen3-ASR 0.6B (MLX, 8-bit) | +13.5pp | [+10.2, +17.0] | [+7.0, +20.2] | ✅ |
| ElevenLabs Scribe v2 | Apple DictationTranscriber | +14.2pp | [+9.9, +18.7] | [+6.5, +21.9] | ✅ |
| ElevenLabs Scribe v2 | Grok Voice Transcribe 1.0 | +21.7pp | [+18.0, +25.6] | [+13.6, +28.6] | ✅ |
| Gemini 3.8 Flash (no thinking) | Qwen3.8-Omni-Flash | +0.3pp | [-4.6, +5.1] | [-7.7, +9.2] | ➖ |
| Gemini 3.8 Flash (no thinking) | ElevenLabs Scribe v3 | +0.5pp | [-3.5, +4.5] | [-6.5, +7.8] | ➖ |
| Gemini 3.8 Flash (no thinking) | Gemini Transcribe 1 | +0.5pp | [-3.8, +4.8] | [-7.4, +8.7] | ➖ |
| Gemini 3.8 Flash (no thinking) | Qwen3.8-Omni-Flash (no thinking) | +1.2pp | [-3.4, +5.6] | [-7.4, +9.5] | ➖ |
| Gemini 3.8 Flash (no thinking) | Gemini 3.5 Transcribe | +1.9pp | [-2.6, +6.4] | [-7.5, +10.5] | ➖ |
| Gemini 3.8 Flash (no thinking) | Cohere Transcribe 2 Nano (MLX) | +2.5pp | [-1.6, +6.6] | [-5.3, +11.5] | ➖ |
| Gemini 3.8 Flash (no thinking) | Meta Muse Voice Transcribe | +2.7pp | [-2.3, +7.7] | [-6.0, +12.9] | ➖ |
| Gemini 3.8 Flash (no thinking) | Apple SpeechTranscriber | +2.7pp | [-1.7, +7.3] | [-6.8, +10.6] | ➖ |
| Gemini 3.8 Flash (no thinking) | Groq Whisper large-v3 | +4.7pp | [+0.6, +8.8] | [-2.8, +12.0] | 🔸 |
| Gemini 3.8 Flash (no thinking) | Qwen3-ASR 1.7B (MLX, 8-bit) | +7.9pp | [+3.8, +11.9] | [-0.9, +15.7] | 🔸 |
| Gemini 3.8 Flash (no thinking) | Grok Voice Transcribe 2.0 | +7.9pp | [+2.6, +13.0] | [-2.0, +17.8] | 🔸 |
| Gemini 3.8 Flash (no thinking) | Qwen3-ASR 0.6B (MLX, 8-bit) | +13.3pp | [+8.5, +18.1] | [+5.0, +21.8] | ✅ |
| Gemini 3.8 Flash (no thinking) | Apple DictationTranscriber | +14.0pp | [+9.1, +19.2] | [+4.7, +22.6] | ✅ |
| Gemini 3.8 Flash (no thinking) | Grok Voice Transcribe 1.0 | +21.5pp | [+16.5, +26.6] | [+11.3, +30.8] | ✅ |
| Qwen3.8-Omni-Flash | ElevenLabs Scribe v3 | +0.2pp | [-2.9, +3.5] | [-5.6, +6.8] | ➖ |
| Qwen3.8-Omni-Flash | Gemini Transcribe 1 | +0.3pp | [-2.8, +3.4] | [-4.9, +6.3] | ➖ |
| Qwen3.8-Omni-Flash | Qwen3.8-Omni-Flash (no thinking) | +1.0pp | [-1.3, +3.1] | [-3.1, +4.5] | ➖ |
| Qwen3.8-Omni-Flash | Gemini 3.5 Transcribe | +1.6pp | [-1.5, +4.9] | [-3.7, +8.9] | ➖ |
| Qwen3.8-Omni-Flash | Cohere Transcribe 2 Nano (MLX) | +2.2pp | [-1.2, +5.6] | [-4.3, +8.0] | ➖ |
| Qwen3.8-Omni-Flash | Meta Muse Voice Transcribe | +2.4pp | [-1.0, +5.7] | [-4.1, +7.6] | ➖ |
| Qwen3.8-Omni-Flash | Apple SpeechTranscriber | +2.4pp | [-1.2, +6.0] | [-4.1, +8.5] | ➖ |
| Qwen3.8-Omni-Flash | Groq Whisper large-v3 | +4.4pp | [+1.4, +7.5] | [-1.1, +10.7] | 🔸 |
| Qwen3.8-Omni-Flash | Qwen3-ASR 1.7B (MLX, 8-bit) | +7.6pp | [+4.4, +10.9] | [+2.2, +13.5] | ✅ |
| Qwen3.8-Omni-Flash | Grok Voice Transcribe 2.0 | +7.6pp | [+3.5, +11.9] | [-0.2, +15.1] | 🔸 |
| Qwen3.8-Omni-Flash | Qwen3-ASR 0.6B (MLX, 8-bit) | +13.0pp | [+9.8, +16.5] | [+7.5, +20.1] | ✅ |
| Qwen3.8-Omni-Flash | Apple DictationTranscriber | +13.7pp | [+9.4, +17.9] | [+5.2, +21.3] | ✅ |
| Qwen3.8-Omni-Flash | Grok Voice Transcribe 1.0 | +21.2pp | [+17.1, +25.4] | [+12.2, +28.3] | ✅ |
| ElevenLabs Scribe v3 | Gemini Transcribe 1 | +0.1pp | [-2.8, +2.9] | [-6.1, +5.8] | ➖ |
| ElevenLabs Scribe v3 | Qwen3.8-Omni-Flash (no thinking) | +0.8pp | [-2.5, +3.8] | [-4.9, +5.8] | ➖ |
| ElevenLabs Scribe v3 | Gemini 3.5 Transcribe | +1.4pp | [-1.6, +4.5] | [-3.5, +6.6] | ➖ |
| ElevenLabs Scribe v3 | Cohere Transcribe 2 Nano (MLX) | +2.0pp | [-1.0, +5.0] | [-5.0, +7.3] | ➖ |
| ElevenLabs Scribe v3 | Meta Muse Voice Transcribe | +2.2pp | [-1.1, +5.5] | [-3.8, +8.0] | ➖ |
| ElevenLabs Scribe v3 | Apple SpeechTranscriber | +2.2pp | [-1.1, +5.6] | [-3.3, +7.8] | ➖ |
| ElevenLabs Scribe v3 | Groq Whisper large-v3 | +4.2pp | [+1.1, +7.3] | [-1.4, +9.4] | 🔸 |
| ElevenLabs Scribe v3 | Qwen3-ASR 1.7B (MLX, 8-bit) | +7.4pp | [+4.6, +10.3] | [+2.7, +12.2] | ✅ |
| ElevenLabs Scribe v3 | Grok Voice Transcribe 2.0 | +7.4pp | [+3.1, +11.6] | [-1.1, +14.4] | 🔸 |
| ElevenLabs Scribe v3 | Qwen3-ASR 0.6B (MLX, 8-bit) | +12.8pp | [+9.4, +16.2] | [+6.4, +19.6] | ✅ |
| ElevenLabs Scribe v3 | Apple DictationTranscriber | +13.5pp | [+9.4, +17.8] | [+6.0, +20.9] | ✅ |
| ElevenLabs Scribe v3 | Grok Voice Transcribe 1.0 | +21.0pp | [+17.3, +25.0] | [+12.6, +28.0] | ✅ |
| Gemini Transcribe 1 | Qwen3.8-Omni-Flash (no thinking) | +0.7pp | [-2.5, +3.7] | [-5.4, +6.0] | ➖ |
| Gemini Transcribe 1 | Gemini 3.5 Transcribe | +1.3pp | [-1.4, +4.2] | [-3.9, +6.1] | ➖ |
| Gemini Transcribe 1 | Cohere Transcribe 2 Nano (MLX) | +1.9pp | [-1.0, +4.7] | [-3.4, +7.0] | ➖ |
| Gemini Transcribe 1 | Meta Muse Voice Transcribe | +2.2pp | [-1.4, +5.7] | [-4.4, +7.6] | ➖ |
| Gemini Transcribe 1 | Apple SpeechTranscriber | +2.2pp | [-1.2, +5.4] | [-4.2, +8.5] | ➖ |
| Gemini Transcribe 1 | Groq Whisper large-v3 | +4.2pp | [+1.1, +7.1] | [-1.4, +9.3] | 🔸 |
| Gemini Transcribe 1 | Qwen3-ASR 1.7B (MLX, 8-bit) | +7.3pp | [+4.5, +10.2] | [+2.4, +12.8] | ✅ |
| Gemini Transcribe 1 | Grok Voice Transcribe 2.0 | +7.3pp | [+3.8, +11.1] | [+0.5, +13.7] | ✅ |
| Gemini Transcribe 1 | Qwen3-ASR 0.6B (MLX, 8-bit) | +12.8pp | [+9.5, +16.3] | [+7.3, +19.7] | ✅ |
| Gemini Transcribe 1 | Apple DictationTranscriber | +13.4pp | [+9.6, +17.2] | [+6.4, +20.4] | ✅ |
| Gemini Transcribe 1 | Grok Voice Transcribe 1.0 | +20.9pp | [+17.4, +24.6] | [+14.5, +27.2] | ✅ |
| Qwen3.8-Omni-Flash (no thinking) | Gemini 3.5 Transcribe | +0.6pp | [-2.4, +4.1] | [-4.6, +6.8] | ➖ |
| Qwen3.8-Omni-Flash (no thinking) | Cohere Transcribe 2 Nano (MLX) | +1.2pp | [-2.0, +4.5] | [-4.2, +7.3] | ➖ |
| Qwen3.8-Omni-Flash (no thinking) | Meta Muse Voice Transcribe | +1.5pp | [-1.9, +4.7] | [-4.3, +9.1] | ➖ |
| Qwen3.8-Omni-Flash (no thinking) | Apple SpeechTranscriber | +1.5pp | [-1.7, +4.7] | [-3.9, +7.6] | ➖ |
| Qwen3.8-Omni-Flash (no thinking) | Groq Whisper large-v3 | +3.5pp | [+0.7, +6.2] | [-1.1, +8.8] | 🔸 |
| Qwen3.8-Omni-Flash (no thinking) | Qwen3-ASR 1.7B (MLX, 8-bit) | +6.6pp | [+3.7, +9.8] | [+1.9, +12.6] | ✅ |
| Qwen3.8-Omni-Flash (no thinking) | Grok Voice Transcribe 2.0 | +6.6pp | [+2.2, +11.2] | [-1.0, +14.5] | 🔸 |
| Qwen3.8-Omni-Flash (no thinking) | Qwen3-ASR 0.6B (MLX, 8-bit) | +12.1pp | [+8.6, +15.8] | [+5.9, +19.3] | ✅ |
| Qwen3.8-Omni-Flash (no thinking) | Apple DictationTranscriber | +12.7pp | [+8.6, +16.9] | [+5.4, +20.3] | ✅ |
| Qwen3.8-Omni-Flash (no thinking) | Grok Voice Transcribe 1.0 | +20.2pp | [+16.3, +24.5] | [+12.3, +28.2] | ✅ |
| Gemini 3.5 Transcribe | Cohere Transcribe 2 Nano (MLX) | +0.6pp | [-2.7, +3.9] | [-6.7, +8.0] | ➖ |
| Gemini 3.5 Transcribe | Meta Muse Voice Transcribe | +0.8pp | [-2.8, +4.2] | [-7.0, +6.4] | ➖ |
| Gemini 3.5 Transcribe | Apple SpeechTranscriber | +0.8pp | [-2.4, +4.0] | [-5.8, +6.9] | ➖ |
| Gemini 3.5 Transcribe | Groq Whisper large-v3 | +2.8pp | [-0.7, +6.1] | [-3.5, +7.9] | ➖ |
| Gemini 3.5 Transcribe | Qwen3-ASR 1.7B (MLX, 8-bit) | +6.0pp | [+3.2, +8.8] | [+1.0, +11.2] | ✅ |
| Gemini 3.5 Transcribe | Grok Voice Transcribe 2.0 | +6.0pp | [+1.9, +10.2] | [-1.4, +13.1] | 🔸 |
| Gemini 3.5 Transcribe | Qwen3-ASR 0.6B (MLX, 8-bit) | +11.4pp | [+8.0, +15.0] | [+5.9, +17.4] | ✅ |
| Gemini 3.5 Transcribe | Apple DictationTranscriber | +12.1pp | [+8.0, +16.3] | [+4.8, +20.2] | ✅ |
| Gemini 3.5 Transcribe | Grok Voice Transcribe 1.0 | +19.6pp | [+15.7, +23.7] | [+12.8, +26.8] | ✅ |
| Cohere Transcribe 2 Nano (MLX) | Meta Muse Voice Transcribe | +0.2pp | [-3.0, +3.4] | [-6.6, +6.0] | ➖ |
| Cohere Transcribe 2 Nano (MLX) | Apple SpeechTranscriber | +0.2pp | [-2.8, +3.3] | [-5.1, +6.2] | ➖ |
| Cohere Transcribe 2 Nano (MLX) | Groq Whisper large-v3 | +2.2pp | [-1.2, +5.7] | [-4.6, +8.5] | ➖ |
| Cohere Transcribe 2 Nano (MLX) | Qwen3-ASR 1.7B (MLX, 8-bit) | +5.4pp | [+2.7, +8.3] | [+0.7, +10.1] | ✅ |
| Cohere Transcribe 2 Nano (MLX) | Grok Voice Transcribe 2.0 | +5.4pp | [+1.5, +9.3] | [-1.0, +11.9] | 🔸 |
| Cohere Transcribe 2 Nano (MLX) | Qwen3-ASR 0.6B (MLX, 8-bit) | +10.9pp | [+7.4, +14.5] | [+4.5, +17.2] | ✅ |
| Cohere Transcribe 2 Nano (MLX) | Apple DictationTranscriber | +11.5pp | [+7.5, +15.5] | [+4.4, +19.0] | ✅ |
| Cohere Transcribe 2 Nano (MLX) | Grok Voice Transcribe 1.0 | +19.0pp | [+15.1, +23.0] | [+11.9, +26.2] | ✅ |
| Meta Muse Voice Transcribe | Apple SpeechTranscriber | +0.0pp | [-3.5, +3.6] | [-9.0, +6.5] | ➖ |
| Meta Muse Voice Transcribe | Groq Whisper large-v3 | +2.0pp | [-1.3, +5.4] | [-4.2, +7.7] | ➖ |
| Meta Muse Voice Transcribe | Qwen3-ASR 1.7B (MLX, 8-bit) | +5.2pp | [+2.1, +8.4] | [-0.1, +11.3] | 🔸 |
| Meta Muse Voice Transcribe | Grok Voice Transcribe 2.0 | +5.1pp | [+0.9, +9.5] | [-2.2, +12.5] | 🔸 |
| Meta Muse Voice Transcribe | Qwen3-ASR 0.6B (MLX, 8-bit) | +10.6pp | [+6.9, +14.4] | [+4.8, +17.9] | ✅ |
| Meta Muse Voice Transcribe | Apple DictationTranscriber | +11.3pp | [+6.7, +15.9] | [+2.7, +20.0] | ✅ |
| Meta Muse Voice Transcribe | Grok Voice Transcribe 1.0 | +18.8pp | [+14.7, +23.0] | [+11.4, +26.4] | ✅ |
| Apple SpeechTranscriber | Groq Whisper large-v3 | +2.0pp | [-1.7, +5.5] | [-4.4, +9.3] | ➖ |
| Apple SpeechTranscriber | Qwen3-ASR 1.7B (MLX, 8-bit) | +5.2pp | [+2.3, +8.2] | [+0.0, +11.3] | 🔸 |
| Apple SpeechTranscriber | Grok Voice Transcribe 2.0 | +5.1pp | [+0.7, +9.6] | [-3.3, +13.7] | 🔸 |
| Apple SpeechTranscriber | Qwen3-ASR 0.6B (MLX, 8-bit) | +10.6pp | [+7.0, +14.2] | [+4.6, +17.4] | ✅ |
| Apple SpeechTranscriber | Apple DictationTranscriber | +11.3pp | [+8.1, +14.7] | [+5.6, +16.9] | ✅ |
| Apple SpeechTranscriber | Grok Voice Transcribe 1.0 | +18.8pp | [+14.8, +22.8] | [+12.6, +27.1] | ✅ |
| Groq Whisper large-v3 | Qwen3-ASR 1.7B (MLX, 8-bit) | +3.2pp | [+0.1, +6.5] | [-2.5, +8.6] | 🔸 |
| Groq Whisper large-v3 | Grok Voice Transcribe 2.0 | +3.1pp | [-1.0, +7.5] | [-4.2, +11.7] | ➖ |
| Groq Whisper large-v3 | Qwen3-ASR 0.6B (MLX, 8-bit) | +8.6pp | [+5.0, +12.4] | [+1.3, +16.2] | ✅ |
| Groq Whisper large-v3 | Apple DictationTranscriber | +9.3pp | [+4.9, +13.8] | [+1.8, +16.2] | ✅ |
| Groq Whisper large-v3 | Grok Voice Transcribe 1.0 | +16.7pp | [+12.9, +20.9] | [+9.6, +24.2] | ✅ |
| Qwen3-ASR 1.7B (MLX, 8-bit) | Grok Voice Transcribe 2.0 | +0.0pp | [-4.0, +4.0] | [-7.7, +7.3] | ➖ |
| Qwen3-ASR 1.7B (MLX, 8-bit) | Qwen3-ASR 0.6B (MLX, 8-bit) | +5.4pp | [+2.2, +8.9] | [+0.0, +11.2] | 🔸 |
| Qwen3-ASR 1.7B (MLX, 8-bit) | Apple DictationTranscriber | +6.1pp | [+2.2, +10.0] | [-0.9, +13.1] | 🔸 |
| Qwen3-ASR 1.7B (MLX, 8-bit) | Grok Voice Transcribe 1.0 | +13.6pp | [+10.2, +17.1] | [+7.9, +19.7] | ✅ |
| Grok Voice Transcribe 2.0 | Qwen3-ASR 0.6B (MLX, 8-bit) | +5.5pp | [+1.1, +9.7] | [-3.6, +14.3] | 🔸 |
| Grok Voice Transcribe 2.0 | Apple DictationTranscriber | +6.1pp | [+1.4, +11.0] | [-2.8, +15.1] | 🔸 |
| Grok Voice Transcribe 2.0 | Grok Voice Transcribe 1.0 | +13.6pp | [+10.4, +17.1] | [+7.6, +20.0] | ✅ |
| Qwen3-ASR 0.6B (MLX, 8-bit) | Apple DictationTranscriber | +0.7pp | [-4.0, +5.3] | [-8.0, +8.5] | ➖ |
| Qwen3-ASR 0.6B (MLX, 8-bit) | Grok Voice Transcribe 1.0 | +8.1pp | [+4.2, +12.4] | [+0.5, +17.9] | ✅ |
| Apple DictationTranscriber | Grok Voice Transcribe 1.0 | +7.5pp | [+3.2, +11.9] | [-0.9, +15.5] | 🔸 |

> Every pair, not just rank-adjacent ones - a chain of indistinguishable neighbours says nothing about the models at the two ends. Paired bootstrap of the per-sample difference (same audio for every model), Bonferroni-adjusted for the number of pairs, plus an exact McNemar test per axis.

Discriminating samples: **120 / 122** · Proposition recall 95/122 · Proposition precision 106/122

## Token Usage & Cost

| Model | ASR in | ASR out | ASR cost | Judge in | Judge out | Judge cost | Total |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Grok Voice Transcribe 1.0** | - | - | $0.3091 | 2,781,803 | 108,527 | $0.2565 | $0.5657 |
| **Gemini 3.8 Flash** | 281,808 | 119,675 | $0.6601 | 2,933,593 | 96,545 | $0.2724 | $0.9326 |
| **Gemini 3.8 Flash (no thinking)** | 281,808 | 20,496 | $0.2882 | 2,789,375 | 90,834 | $0.2523 | $0.5405 |
| **Gemini 3.5 Transcribe** | 281,807 | - | ~$0.9324 | 2,809,493 | 101,174 | $0.2623 | $1.19 |
| **Groq Whisper large-v3** | - | - | $0.3441 | 2,950,900 | 105,990 | $0.2697 | $0.6138 |
| **Meta Muse Voice Transcribe** | - | - | $0.5564 | 2,952,750 | 108,680 | $0.2676 | $0.8240 |
| **Qwen3-ASR 1.7B (MLX, 8-bit)** | 146,882 | 69,164 | - | 2,963,143 | 107,552 | $0.2407 | - |
| **Qwen3-ASR 0.6B (MLX, 8-bit)** | 146,882 | 53,096 | - | 2,946,568 | 113,181 | $0.2526 | - |
| **Apple SpeechTranscriber** | - | - | - | 2,867,513 | 103,155 | $0.2245 | - |
| **Apple DictationTranscriber** | - | - | - | 2,815,230 | 103,979 | $0.2181 | - |
| **Grok Voice Transcribe 2.0** | - | - | $0.3091 | 2,771,256 | 102,948 | $0.3038 | $0.6129 |
| **Qwen3.8-Omni-Flash** | 87,881 | 135,856 | $0.0770 | 2,879,918 | 104,599 | $0.2736 | $0.3506 |
| **Qwen3.8-Omni-Flash (no thinking)** | 83,001 | 17,132 | $0.0205 | 2,877,264 | 104,168 | $0.2596 | $0.2801 |
| **Gemini Transcribe 1** | 281,807 | 17,659 | $0.4803 | 3,178,273 | 96,991 | $0.2826 | $0.7629 |
| **Gemini 4 Hydrogen** | 364,240 | 928,972 | $7.52 | 3,288,337 | 97,461 | $0.2830 | $7.80 |
| **Cohere Transcribe 2 (MLX)** | 2,412 | 28,074 | - | 3,233,242 | 98,728 | $0.2858 | - |
| **Cohere Transcribe 2 Nano (MLX)** | 2,412 | 35,200 | - | 3,212,861 | 106,091 | $0.2991 | - |
| **Gemini 4 Hydrogen (low thinking)** | 364,240 | 91,285 | $1.24 | 3,297,131 | 96,044 | $0.3485 | $1.59 |
| **ElevenLabs Scribe v3** | - | - | $0.6183 | 2,456,340 | 103,545 | $0.2920 | $0.9103 |
| **ElevenLabs Scribe v2** | - | - | $0.6183 | 2,414,893 | 104,093 | $0.2838 | $0.9021 |
| **TOTAL** | | | **-** | | | **$5.43** | **-** |

## Experiment Conditions

| Model | Provider | Request parameters |
| :--- | :--- | :--- |
| **Grok Voice Transcribe 1.0** | xai | `model`: grok-stt<br>`endpoint`: https://api.x.ai/v1/stt<br>`language`: ja<br>`prompt`: (none) |
| **Gemini 3.8 Flash** | gemini | `model`: gemini-3.8-flash<br>`endpoint`: generativelanguage.googleapis.com/v1beta:generateContent<br>`prompt`: Please transcribe the speech in this audio verbatim in Japanese. Do not add any preamble, explanation, or notes. Output only the transcribed text.<br>`temperature`: provider default<br>`thinkingBudget`: provider default<br>`thinkingLevel`: provider default<br>`maxOutputTokens`: provider default |
| **Gemini 3.8 Flash (no thinking)** | gemini | `model`: gemini-3.8-flash<br>`endpoint`: generativelanguage.googleapis.com/v1beta:generateContent<br>`prompt`: Please transcribe the speech in this audio verbatim in Japanese. Do not add any preamble, explanation, or notes. Output only the transcribed text.<br>`temperature`: provider default<br>`thinkingBudget`: 0<br>`thinkingLevel`: provider default<br>`maxOutputTokens`: provider default |
| **Gemini 3.5 Transcribe** | gemini | `model`: gemini-3.5-transcribe<br>`endpoint`: generativelanguage.googleapis.com/v1beta:generateContent<br>`prompt`: Please transcribe the speech in this audio verbatim in Japanese. Do not add any preamble, explanation, or notes. Output only the transcribed text.<br>`temperature`: provider default<br>`thinkingBudget`: provider default<br>`thinkingLevel`: provider default<br>`maxOutputTokens`: provider default |
| **Groq Whisper large-v3** | groq | `model`: whisper-large-v3<br>`endpoint`: https://api.groq.com/openai/v1/audio/transcriptions<br>`language`: ja<br>`response_format`: json<br>`temperature`: provider default<br>`prompt`: (none) |
| **Meta Muse Voice Transcribe** | meta | `model`: muse-voice-transcribe-1.0<br>`endpoint`: https://api.meta.ai/v1/asr/transcribe<br>`mode`: DIARIZATION<br>`audioEncoding`: WAV<br>`languageBias`: Japanese<br>`keywords`: <br>`preprocessing`: ffmpeg -ac 1 -ar 16000 -c:a pcm_s16le |
| **Qwen3-ASR 1.7B (MLX, 8-bit)** | mlx-audio | `framework`: mlx-audio (Apple MLX)<br>`model`: mlx-community/Qwen3-ASR-1.7B-8bit<br>`language`: Japanese<br>`prompt`: none<br>`hotwords`: <br>`maxTokens`: 8192 (library default)<br>`chunkSeconds`: 1200 (library default)<br>`batchSegments`: 1 (library default)<br>`temperature`: 0.0 (library default)<br>`processing`: on-device<br>`hardware`: Apple M1 Pro, 32 GB RAM<br>`timing`: generation only (excludes model load, audio transcoding, and queue wait) |
| **Qwen3-ASR 0.6B (MLX, 8-bit)** | mlx-audio | `framework`: mlx-audio (Apple MLX)<br>`model`: mlx-community/Qwen3-ASR-0.6B-8bit<br>`language`: Japanese<br>`prompt`: none<br>`hotwords`: <br>`maxTokens`: 8192 (library default)<br>`chunkSeconds`: 1200 (library default)<br>`batchSegments`: 1 (library default)<br>`temperature`: 0.0 (library default)<br>`processing`: on-device<br>`hardware`: Apple M1 Pro, 32 GB RAM<br>`timing`: generation only (excludes model load, audio transcoding, and queue wait) |
| **Apple SpeechTranscriber** | apple | `framework`: SpeechAnalyzer<br>`model`: SpeechTranscriber<br>`locale`: ja-JP<br>`preset`: transcription<br>`processing`: on-device<br>`hardware`: Apple M1 Pro, 32 GB RAM<br>`timing`: analyze+finalize (excludes helper launch, asset checks, and queue wait) |
| **Apple DictationTranscriber** | apple | `framework`: SpeechAnalyzer<br>`model`: DictationTranscriber<br>`locale`: ja-JP<br>`preset`: longDictation<br>`processing`: on-device<br>`hardware`: Apple M1 Pro, 32 GB RAM<br>`timing`: analyze+finalize (excludes helper launch, asset checks, and queue wait) |
| **Grok Voice Transcribe 2.0** | xai | `model`: grok-voice-transcribe-2.0<br>`endpoint`: https://api.x.ai/v1/stt<br>`language`: ja<br>`prompt`: (none) |
| **Qwen3.8-Omni-Flash** | qwen | `model`: qwen3.8-omni-flash<br>`endpoint`: https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions<br>`prompt`: Please transcribe the speech in this audio verbatim in Japanese. Do not add any preamble, explanation, or notes. Output only the transcribed text.<br>`modalities`: text<br>`reasoningEffort`: provider default<br>`temperature`: provider default<br>`maxOutputTokens`: provider default |
| **Qwen3.8-Omni-Flash (no thinking)** | qwen | `model`: qwen3.8-omni-flash<br>`endpoint`: https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions<br>`prompt`: Please transcribe the speech in this audio verbatim in Japanese. Do not add any preamble, explanation, or notes. Output only the transcribed text.<br>`modalities`: text<br>`reasoningEffort`: none<br>`temperature`: provider default<br>`maxOutputTokens`: provider default |
| **Gemini Transcribe 1** | gemini | `model`: gemini-transcribe-1<br>`endpoint`: generativelanguage.googleapis.com/v1beta:generateContent<br>`prompt`: Please transcribe the speech in this audio verbatim in Japanese. Do not add any preamble, explanation, or notes. Output only the transcribed text.<br>`temperature`: provider default<br>`thinkingBudget`: provider default<br>`thinkingLevel`: provider default<br>`maxOutputTokens`: provider default |
| **Gemini 4 Hydrogen** | gemini | `model`: gemini-4-hydrogen<br>`endpoint`: generativelanguage.googleapis.com/v1beta:generateContent<br>`prompt`: Please transcribe the speech in this audio verbatim in Japanese. Do not add any preamble, explanation, or notes. Output only the transcribed text.<br>`temperature`: provider default<br>`thinkingBudget`: provider default<br>`thinkingLevel`: provider default<br>`maxOutputTokens`: provider default |
| **Cohere Transcribe 2 (MLX)** | mlx-audio | `framework`: mlx-audio (Apple MLX)<br>`model`: CohereLabs/cohere-transcribe-2.0<br>`language`: ja<br>`transcriptMode`: verbatim<br>`maxTokens`: 1024 per window (library default)<br>`chunking`: ~35s windows split near silence (library behaviour)<br>`processing`: on-device<br>`hardware`: Apple M1 Pro, 32 GB RAM<br>`timing`: generation only (excludes model load, audio transcoding, and queue wait) |
| **Cohere Transcribe 2 Nano (MLX)** | mlx-audio | `framework`: mlx-audio (Apple MLX)<br>`model`: CohereLabs/cohere-transcribe-2.0-nano<br>`language`: ja<br>`transcriptMode`: verbatim<br>`maxTokens`: 1024 per window (library default)<br>`chunking`: ~35s windows split near silence (library behaviour)<br>`processing`: on-device<br>`hardware`: Apple M1 Pro, 32 GB RAM<br>`timing`: generation only (excludes model load, audio transcoding, and queue wait) |
| **Gemini 4 Hydrogen (low thinking)** | gemini | `model`: gemini-4-hydrogen<br>`endpoint`: generativelanguage.googleapis.com/v1beta:generateContent<br>`prompt`: Please transcribe the speech in this audio verbatim in Japanese. Do not add any preamble, explanation, or notes. Output only the transcribed text.<br>`temperature`: provider default<br>`thinkingBudget`: provider default<br>`thinkingLevel`: low<br>`maxOutputTokens`: provider default |
| **ElevenLabs Scribe v3** | elevenlabs | `model_id`: scribe_v3<br>`endpoint`: https://api.elevenlabs.io/v1/speech-to-text<br>`language_code`: ja<br>`tag_audio_events`: false<br>`temperature`: provider default<br>`keyterms`: (none) |
| **ElevenLabs Scribe v2** | elevenlabs | `model_id`: scribe_v2<br>`endpoint`: https://api.elevenlabs.io/v1/speech-to-text<br>`language_code`: ja<br>`tag_audio_events`: false<br>`temperature`: provider default<br>`keyterms`: (none) |

_Generated by `kikitori publish` from run `run_2026-09-21T09-00-00-000Z` on 2026-12-28, at github.com/ainoya/kikitori-bench @ `d8ff831+local changes`._
