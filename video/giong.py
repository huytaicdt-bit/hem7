"""Lồng tiếng loạt video ngắn bằng VieNeu-TTS chạy trên máy.

    <vieneu>/.venv/Scripts/python.exe video/giong.py <thư mục nháp> [khóa,khóa,...]

Đọc video/thoai.json. Mỗi câu đọc vài lượt, Whisper chép lại, bản khớp lời nhất được chép vào video/giong/<khóa>.wav.
"""
import difflib, json, re, sys
from pathlib import Path
import librosa, numpy as np, soundfile as sf, torch

HERE = Path(__file__).parent
D = Path(sys.argv[1]); D.mkdir(parents=True, exist_ok=True)
OUT = HERE / "giong"; OUT.mkdir(exist_ok=True)
only = set(sys.argv[2].split(",")) if len(sys.argv) > 2 else None
data = json.loads((HERE / "thoai.json").read_text(encoding="utf-8"))
lines = {k: v for k, v in data["cau"].items() if not only or k in only}
SEEDS = 3


def norm(s):
    return " ".join(re.sub(r"[^\w\s]", " ", s.lower()).split())


if __name__ == "__main__":
    from vieneu import Vieneu
    tts = Vieneu(mode="v3turbo", backend="pytorch", device="cuda")
    rows = []
    for key, line in lines.items():
        for seed in range(SEEDS):
            torch.manual_seed(seed)
            f = D / f"{key}__{seed}.wav"
            tts.save(tts.infer(line.get("doc", line["chu"]), voice=data["giong"][line["ai"]]), f)
            rows.append(dict(key=key, file=f, text=line.get("doc", line["chu"])))
        print("đọc", key, flush=True)
    del tts; torch.cuda.empty_cache()
    from transformers import WhisperForConditionalGeneration, WhisperProcessor
    repo = "openai/whisper-small"
    proc = WhisperProcessor.from_pretrained(repo)
    model = WhisperForConditionalGeneration.from_pretrained(repo).to("cuda").eval()
    best = {}
    for r in rows:
        y, _ = librosa.load(r["file"], sr=16000)
        x = proc(y, sampling_rate=16000, return_tensors="pt").input_features.to("cuda")
        with torch.no_grad():
            ids = model.generate(x, language="vi", task="transcribe", max_new_tokens=60)
        r["heard"] = proc.batch_decode(ids, skip_special_tokens=True)[0].strip()
        r["match"] = difflib.SequenceMatcher(None, norm(r["text"]), norm(r["heard"])).ratio()
        if r["key"] not in best or r["match"] > best[r["key"]]["match"] + .01:
            best[r["key"]] = r
    for k, r in best.items():
        y, sr = librosa.load(r["file"], sr=44100, mono=True)
        y = librosa.effects.trim(y, top_db=38)[0]
        y = y / max(1e-4, np.abs(y).max()) * .9
        sf.write(OUT / f"{k}.wav", y, 44100, subtype="PCM_16")
        print(f"{k:14} khớp {r['match']:.2f} dài {len(y)/44100:.2f} | {r['text']} | {r['heard']}", flush=True)
