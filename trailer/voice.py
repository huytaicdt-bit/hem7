"""Lồng tiếng trailer bằng VieNeu-TTS chạy ngay trên máy.

    <vieneu>/.venv/Scripts/python.exe trailer/voice.py <thư mục nháp>

Mỗi câu được đọc nhiều lượt, Whisper chép lại để loại bản đọc sai, giữ bản đúng lời và có ngữ điệu nhất.
"""
import difflib, json, re, sys
from pathlib import Path
import librosa, numpy as np, soundfile as sf, torch

D = Path(sys.argv[1]); D.mkdir(parents=True, exist_ok=True)
LINES = {  # khóa: (câu, các giọng được thử)
    "ba_hem": ("Hẻm mình nhỏ xíu. Mà chưa đêm nào tắt đèn.", ["Kim Thanh", "Mỹ Duyên"]),
    "ba_mot": ("Một phần trăm...", ["Kim Thanh", "Mỹ Duyên"]),
    "ba_du": ("Dư sức đánh mày rồi!", ["Kim Thanh", "Mỹ Duyên"]),
    "ba_dau": ("Cả hẻm đâu...", ["Kim Thanh", "Mỹ Duyên"]),
    "ba_bieu": ("Ra đây bà biểu!", ["Kim Thanh", "Mỹ Duyên"]),
    "pin": ("Đứa nào... rồi cũng hết pin.", ["Đức Trí", "Thái Sơn"]),
    "sau_toi": ("Tới liền!", ["Thái Sơn", "Adam"]),
    "co_xoi": ("Xôi nóng tới đây!", ["Mỹ Duyên", "Thục Đoan"]),
    "tren": ("Hẻm trên xuống phụ nè!", ["Đức Trí", "Minh Triết"]),
    "cu": ("Con cũng được tính hả bà?", ["Thùy Dung", "Mỹ Duyên"]),
    "sau_o": ("Ủa... ai có ổ nối dài hông?", ["Thái Sơn", "Đức Trí"]),
}
SEEDS = 6

def norm(s):
    return " ".join(re.sub(r"[^\w\s]", " ", s.lower().replace("1%", "một phần trăm")).split())

if __name__ == "__main__":
    from vieneu import Vieneu
    tts = Vieneu(mode="v3turbo", backend="pytorch", device="cuda")
    rows = []
    for key, (text, voices) in LINES.items():
        for v in voices:
            for seed in range(SEEDS):
                torch.manual_seed(seed)
                f = D / f"{key}__{v.replace(' ', '-')}__{seed}.wav"
                tts.save(tts.infer(text, voice=v), f)
                rows.append(dict(key=key, voice=v, seed=seed, file=f.name, text=text))
    del tts; torch.cuda.empty_cache()
    from transformers import WhisperForConditionalGeneration, WhisperProcessor
    repo = "openai/whisper-small"
    proc = WhisperProcessor.from_pretrained(repo); model = WhisperForConditionalGeneration.from_pretrained(repo).to("cuda").eval()
    for r in rows:
        y, _ = librosa.load(D / r["file"], sr=16000)
        x = proc(y, sampling_rate=16000, return_tensors="pt").input_features.to("cuda")
        with torch.no_grad():
            r["heard"] = proc.batch_decode(model.generate(x, language="vi", task="transcribe", max_new_tokens=60), skip_special_tokens=True)[0].strip()
        r["match"] = round(difflib.SequenceMatcher(None, norm(r["text"]), norm(r["heard"])).ratio(), 3)
        f0 = librosa.pyin(y, fmin=65, fmax=550, sr=16000, hop_length=256)[0]; f0 = f0[~np.isnan(f0)]
        r["f0"] = round(float(np.median(f0)), 1) if len(f0) else 0
        r["range"] = round(float(12 * np.log2(np.percentile(f0, 95) / np.percentile(f0, 5))), 1) if len(f0) else 0
        t = librosa.effects.trim(y, top_db=35)[1]; r["dur"] = round((t[1] - t[0]) / 16000, 2)
    (D / "rows.json").write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
    for r in rows:
        print(f"{r['key']:8} {r['voice']:10} {r['seed']} khớp {r['match']:.2f} cao độ {r['f0']:5} biên {r['range']:4} dài {r['dur']:4} | {r['heard']}")
