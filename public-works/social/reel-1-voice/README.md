# Reel 1 voice-over (Kokoro, af_heart)

Six narration segments for the introductory reel, made with the free Kokoro voice model
(`kokoro-onnx`, voice `af_heart`), and no pitch processing. Regenerate with `make_voice.py`
(needs `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the kokoro-onnx releases in the working folder).

"MPs" is written "em-pees" in the script so the voice says "em-peez", not "M-P-S".

| seg | text | length |
|---|---|---|
| a | We tracked one hundred and sixty-four public projects across Mumbai. So, do you know which ones are in your ward? | 6.27 s |
| b | Of those... forty-four are delayed, or stalled. | 2.69 s |
| c | Every ward. 227 corporator seats. 36 MLAs. Six MPs. See who answers for your street! | 8.04 s |
| d | Now, here's one most people don't know. At its 2023 peak... could deliver only 3,782. | 16.10 s |
| e | Nothing is estimated. Every number is checked twice, and linked to its source. | 4.48 s |
| f | Mumbai Public Works. Find your ward... link in bio! | 3.46 s |

## Timeline (45.0 s reel)

Segments a and d are longer than the scene slots of the first cut (43.2 s), so the scenes move:

| scene | scene window | voice starts |
|---|---|---|
| a | 0.0 – 6.9 | 0.4 |
| b | 6.9 – 10.1 | 7.0 |
| c | 10.1 – 18.7 | 10.2 |
| d | 18.7 – 35.3 | 18.8 |
| e | 35.3 – 40.2 | 35.4 |
| f | 40.2 – 45.0 | 40.3 |
