"""Lồng tiếng Anh kiểu trailer Hollywood bằng Kokoro (chạy trên máy).

    python trailer/voice-en.py <thư mục có kokoro.onnx, voices.bin> <thư mục nháp>

Cần pip install kokoro-onnx. Câu và thời điểm nằm trong dialog-en.json.
"""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

M, D = Path(sys.argv[1]), Path(sys.argv[2]); D.mkdir(parents=True, exist_ok=True)
CAST = {"dan": "am_onyx", "pin": "bm_lewis", "ba": "af_kore", "sau": "am_eric", "co": "af_bella", "tren": "am_puck", "cu": "af_jessica"}  # người dẫn, Vua Hết Pin, Bà Tư...
SPEED = {"dan": .8, "pin": .85, "ba": .86}
k = Kokoro(str(M / "kokoro.onnx"), str(M / "voices.bin")); rows = []
for d in json.loads((Path(__file__).parent / "dialog-en.json").read_text(encoding="utf-8")):
    for v in [CAST[d["who"]]]:
        sp = SPEED.get(d["who"], 1.)
        for r in range(4):  # đọc nhanh dần tới khi vừa chỗ
            y, sr = k.create(d["say"], voice=v, speed=sp, lang="en-gb" if v[0] == "b" else "en-us")
            e = np.flatnonzero(np.abs(y) > np.abs(y).max() * .02); n = (e[-1] - e[0]) / sr; room = d["to"] - d["from"] - .05
            if n <= room or sp >= 1.35: break
            sp = min(1.35, sp * n / room * 1.03)
        y = y[max(0, e[0] - 240):e[-1] + 1200]; f = f"{d['key']}.wav"; sf.write(D / f, y, sr)
        rows.append({"file": f, "key": d["key"], "voice": v, "say": d["say"], "dur": round(n, 2), "room": round(room, 2), "speed": round(sp, 2)})
(D / "rows.json").write_text(json.dumps(rows, ensure_ascii=False), encoding="utf-8"); print(len(rows), "bản")
