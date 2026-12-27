"""Kiểm tra phần tiếng: Whisper có nghe ra lời thoại trong bản trộn không.

    <vieneu>/.venv/Scripts/python.exe trailer/check-audio.py <tệp.wav> [tệp khác.wav ...] [en]
"""
import difflib, json, re, sys
from pathlib import Path
import librosa, numpy as np, torch
from transformers import WhisperForConditionalGeneration, WhisperProcessor
repo = "openai/whisper-small"; P = WhisperProcessor.from_pretrained(repo); M = WhisperForConditionalGeneration.from_pretrained(repo).to("cuda").eval()
n = lambda s: " ".join(re.sub(r"[^\w\s]", " ", s.lower()).split())
EN = "en" in sys.argv; T = "say" if EN else "text"
for f in [a for a in sys.argv[1:] if a != "en"]:
  y, _ = librosa.load(f, sr=16000); print('==', Path(f).name)
  for d in json.loads((Path(__file__).parent / ("dialog-en.json" if EN else "dialog.json")).read_text(encoding="utf-8")):
      x = P(y[int(max(0, d["from"] - .3) * 16000):int((d["to"] + .3) * 16000)], sampling_rate=16000, return_tensors="pt").input_features.to("cuda")
      with torch.no_grad(): h = P.batch_decode(M.generate(x, language="en" if EN else "vi", task="transcribe", max_new_tokens=40), skip_special_tokens=True)[0].strip()
      print(f"{difflib.SequenceMatcher(None, n(d[T]), n(h)).ratio():.2f} {d['key']:8} {d[T]}  ->  {h}")
