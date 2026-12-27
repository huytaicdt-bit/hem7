"""Phối nhạc, tiếng động và lời thoại cho trailer.

    python trailer/score.py <thư mục mẫu nhạc cụ> <thư mục thoại> <tệp.wav> <ffmpeg> [en]

Mẫu nhạc cụ: VSCO 2 CE và VCSL của Versilian Studios (CC0). Giai điệu lấy từ motif gốc của game.
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile
from scipy.ndimage import minimum_filter1d, uniform_filter1d

SR, END = 48000, 52.5
N = int(SR * END)
rnd = np.random.default_rng(7)
SAMP, VOICE, OUT = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
FF = sys.argv[4]
EN = "en" in sys.argv[5:]  # bản lồng tiếng Anh: dialog-en.json, giọng trong giong-en/
CUT = json.loads((Path(__file__).parent / ("dialog-en.json" if EN else "dialog.json")).read_text(encoding="utf-8"))
SEC = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------- đọc mẫu ----------
def load(p):
    import soundfile as sf
    y, sr = sf.read(p, dtype="float32", always_2d=True)
    y = y[:, :2] if y.shape[1] > 1 else np.repeat(y, 2, 1)
    if sr != SR:
        y = signal.resample_poly(y, SR // 100, sr // 100, axis=0).astype("float32")
    e = np.abs(y).max(1); k = np.argmax(e > e.max() * .012)
    return y[max(0, k - 120):]

def pitch(y):
    m = y.mean(1); a = int(.12 * SR); s = m[a:a + int(.35 * SR)]
    if len(s) < 4096: s = m[:int(.4 * SR)]
    s = s - s.mean(); L = len(s); f = np.fft.rfft(s, 2 * L); c = np.fft.irfft(f * np.conj(f))[:L] / np.arange(L, 0, -1)
    lo, hi = SR // 2400, SR // 26; c = c / c[0]; hi = min(hi, L - 1); best = c[lo:hi].max()
    k = lo + np.argmax(c[lo:hi] > best * .93)
    while k + 1 < hi and c[k + 1] > c[k]: k += 1
    return 69 + 12 * np.log2(SR / k / 440)

NAMES = {n: i for i, n in enumerate("C C# D D# E F F# G G# A A# B".split())}
class Inst:
    def __init__(s, folder, pat=r"_([A-Ga-g]#?)(-?\d)_", want=""):
        s.f = {}; s.cache = {}; s.fix = {}; off = []
        for p in sorted(SAMP.glob("*/" + folder.replace("/", "~") + "~*.wav")):
            nm = p.name.split("~")[-1]
            if want and not re.search(want, nm): continue
            m = re.search(pat, "_" + nm)
            if m: s.f.setdefault((int(m[2]) + 1) * 12 + NAMES[m[1].upper()], []).append(p)
        # Mỗi thư viện đặt số quãng tám một kiểu: đo cao độ thật để biết lệch mấy quãng.
        ks = sorted(s.f)
        for k in ks[len(ks) // 4::max(1, len(ks) // 5)]:
            off.append(round((pitch(load(s.f[k][0])) - k) / 12))
        s.off = 12 * int(np.median(off)); s.i = 0; s.name = folder
    def get(s, m):
        k = min(s.f, key=lambda q: abs(q + s.off - m)); a = s.f[k]; s.i += 1; p = a[s.i % len(a)]
        if p not in s.cache: s.cache[p] = load(p)
        y = s.cache[p]; fix = 0
        if "Dan Tranh" in s.name:  # đàn tranh thu mộc, có dây lệch gần một cung: chỉnh theo cao độ đo được
            fix = s.fix.setdefault(p, pitch(y) - k - s.off); fix = fix if abs(fix) < 1.5 else 0
        r = 2 ** ((m - k - s.off - fix) / 12)
        if abs(r - 1) < 1e-4: return y
        x = np.arange(0, len(y) - 1, r); i = x.astype(int); f = (x - i)[:, None]
        return y[i] * (1 - f) + y[i + 1] * f

def one(glob):
    a = sorted(SAMP.glob("*/*" + glob + "*.wav"))
    if not a: raise SystemExit("thiếu mẫu " + glob)
    return load(a[0])

# ---------- bàn trộn ----------
bus = {k: np.zeros((N + SR * 8, 2), "float32") for k in ("mus", "musw", "sfx", "sfxw", "vox", "voxw")}
def put(b, y, t, g=1., pan=0., wet=.25):
    if y.ndim == 1: y = np.repeat(y[:, None], 2, 1)
    i = int(t * SR)
    if i < 0: y = y[-i:]; i = 0
    n = min(len(y), len(bus[b]) - i)
    if n <= 0: return
    q = np.array([min(1, 1 - pan), min(1, 1 + pan)], "float32") * g; z = y[:n] * q
    bus[b][i:i + n] += z
    if wet: bus[b + "w"][i:i + n] += z * wet
def note(ins, m, t, d, g=1., pan=0., wet=.35, att=0., rel=.22):
    y = ins.get(m) / 1.0; y = y / max(.02, float(np.abs(y[:int(1.2 * SR)]).max())); n = min(len(y), int((d + rel) * SR)); y = y[:n].copy(); r = min(n, int(rel * SR)); y[-r:] *= np.linspace(1, 0, r)[:, None] ** 1.5
    if att: a = min(n, int(att * SR)); y[:a] *= np.linspace(0, 1, a)[:, None]
    put("mus", y * .8, t, g, pan, wet)
def sos(y, lo=None, hi=None, o=2):
    if lo and hi: s = signal.butter(o, [lo, hi], "bandpass", fs=SR, output="sos")
    elif lo: s = signal.butter(o, lo, "highpass", fs=SR, output="sos")
    else: s = signal.butter(o, hi, "lowpass", fs=SR, output="sos")
    return signal.sosfilt(s, y, axis=0).astype("float32")
noise = lambda d, ch=2: rnd.standard_normal((int(d * SR), ch)).astype("float32") * .3
norm = lambda y: y / (np.abs(y).max() + 1e-9)
def shape(y, pts):
    t = np.linspace(0, 1, len(y)); return y * np.interp(t, *zip(*pts))[:, None] if y.ndim > 1 else y * np.interp(t, *zip(*pts))
def sweep(d, a, b, q=1.4, curve=1.):  # tiếng gió: dải tần trượt từ a sang b
    y = noise(d); n = len(y); out = np.zeros_like(y); B = 2048; win = np.hanning(B)[:, None]
    for i in range(0, n - B, B // 2):
        k = (i / n) ** curve; f = a * (b / a) ** k; F = np.fft.rfft(y[i:i + B] * win, axis=0); fr = np.fft.rfftfreq(B, 1 / SR)
        F *= np.exp(-(np.log2(np.maximum(fr, 1) / f) * q) ** 2)[:, None]; out[i:i + B] += np.fft.irfft(F, axis=0)
    return norm(out).astype("float32")

# ---------- tiếng động tổng hợp ----------
def sub(d=2.2, f0=95, f1=32, k=9, drive=1.6):
    t = SEC(d); f = f1 + (f0 - f1) * np.exp(-t * k); return np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6 / d) * drive).astype("float32")
def thunder(d=3.5, crack=1.):
    y = noise(d); t = SEC(d)[:, None]; low = norm(sos(y, hi=140)) * np.exp(-t * 1.1) * (.7 + .3 * np.sin(t * 17 + 3 * np.sin(t * 5)))
    c = norm(sos(y, lo=900)) * np.exp(-t * 16) * crack; c2 = norm(sos(y, 200, 1600)) * np.exp(-t * 4.5) * .5; return np.tanh((low * 1.2 + c + c2) * 1.3).astype("float32")
def zap(d=.35, f=70):
    t = SEC(d); s = signal.sawtooth(2 * np.pi * f * t) * (rnd.random(len(t)) < .75); n = noise(d, 1)[:, 0] * (np.sin(2 * np.pi * 47 * t) > .2)
    return sos((s * .5 + n * 2) * np.exp(-t * 5 / d), 300, 6000)
def beep(f, d=.09, duty=.5): t = SEC(d); return (signal.square(2 * np.pi * f * t, duty) * np.minimum(1, t * 900) * np.minimum(1, (d - t) * 300)).astype("float32")
def whoosh(d=.9, a=250, b=2600, peak=.6): return shape(sweep(d, a, b), [(0, 0), (peak * .6, .25), (peak, 1), (1, 0)])
def riser(d, a=180, b=5200):
    t = SEC(d); k = t / d; tone = np.sin(2 * np.pi * np.cumsum(80 * 2 ** (k * 3)) / SR) * k ** 2 * .35
    return (sweep(d, a, b, 1.1) * (k ** 2.2)[:, None] + tone[:, None]).astype("float32")
def engine(d, rpm):  # tiếng xe số: xung nổ theo vòng tua
    t = SEC(d); f = np.interp(t / d, *zip(*rpm)); ph = np.cumsum(f) / SR; e = np.exp(-(ph % 1) * 5) * np.sin(2 * np.pi * (ph % 1) * 5) + .5 * np.exp(-((ph * .5) % 1) * 6)
    y = np.tanh((e - e.mean()) * 2.4) + noise(d, 1)[:, 0] * .35 * np.exp(-(ph % 1) * 4); return norm(sos(y, 70, 3400)).astype("float32")
def splat(): t = SEC(.4); return norm(sos(noise(.4), 200, 2400) * np.exp(-t * 18)[:, None] + (np.sin(2 * np.pi * np.cumsum(180 * np.exp(-t * 12) + 60) / SR) * np.exp(-t * 13))[:, None] * .6)

print("nạp nhạc cụ...", flush=True)
I = {k: Inst(*a) for k, a in {
    "hornS": ("Brass/F Horn/sus",), "hornT": ("Brass/F Horn/stac",), "tbnS": ("Brass/Tenor Trombone/sus",), "tbnT": ("Brass/Tenor Trombone/stac",),
    "tubaS": ("Brass/Tuba/sus",), "tubaT": ("Brass/Tuba/stac",), "tptS": ("Brass/Trumpet/sus",), "tptT": ("Brass/Trumpet/stac",),
    "vcP": ("Strings/Cello Section/spic",), "vcS": ("Strings/Cello Section/susvib",), "vcR": ("Strings/Cello Section/trem",), "vaP": ("Strings/Viola Section/spic",), "vaS": ("Strings/Viola Section/susvib",),
    "vnP": ("Strings/Violin Section/Spic",), "vnS": ("Strings/Violin Section/susVib",), "vnR": ("Strings/Violin Section/Trem",), "cbS": ("Strings/Solo Contrabass/SusVib",), "cbP": ("Strings/Solo Contrabass/Spic",),
    "tranh": ("Chordophones/Zithers/Dan Tranh/Normal",), "tranhV": ("Chordophones/Zithers/Dan Tranh/Vibrato",), "tranhR": ("Chordophones/Zithers/Dan Tranh/Tremolo",), "piano": ("Chordophones/Zithers/Grand Piano, Kawai/Sustains",),
    "bell": ("Idiophones/Struck Idiophones/Tubular Bells 1",)}.items()}
print({k: (len(v.f), v.off) for k, v in I.items()}, flush=True)
S = {k: norm(one(g)) for k, g in dict(bd="Bass Drum 2~bassdrum_hit_ff", bdf="drums~bass~bdrum_fff_1", bd3="bdrum3_fff", big="EthnicLargeMallet_hit_ff_1", big2="EthnicLargeMallet_hit_ff_2", tom="tenor_fff_rr1", tom2="tenor_fff_rr2", tom3="tenor_ff_rr1",
    timp="Timpani1_Hit_v3_rr1", timp2="Timpani2_Hit_v4_rr1", roll="Timpani2_Roll_v5", gong="gong_hit_fff", gongs="gong_scrape_2", cym="cymbal_crash1_ff2", cres="susCymb1_cresc_2s", cres4="susCymb1_cresc_4s", bow="susCymb1_bow_13",
    anvil="Anvil_Hit1_v3", brake="BrakeDrum1_Hammer_v3", whistle="BallWhistle_Long", whistle2="BallWhistle_Short", glissU="Gliss_Up_Med_ff", glissD="Gliss_Dwn_Slw_ff", glissU2="Gliss_Up_Slw_ff", tri="triangle~1~", snR="Rope Tension~Low~", bdroll="bassdrum_roll_ff", scr="susCymb1_scrape").items()}

def braam(t, root=26, d=3., g=1.):
    for m, k in ((root, "tubaS"), (root + 12, "tbnS"), (root + 19, "tbnS"), (root + 12, "hornS"), (root + 24, "hornS")):
        y = I[k].get(m); n = min(len(y), int(d * SR)); y = norm(y[:n]) * np.exp(-SEC(n / SR)[:n, None] * 1.1 / d * 1.6); y[-int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR))[:, None] if n > .4 * SR else 1
        put("mus", np.tanh(y * 3.2).astype("float32") * .5, t, .33 * g, 0, .5)
    s = SEC(d); q = signal.sawtooth(2 * np.pi * hz(root) * s) + signal.sawtooth(2 * np.pi * hz(root) * 1.006 * s) + .6 * signal.sawtooth(2 * np.pi * hz(root - 12) * s)
    cut = 900 * np.exp(-s * 2.2) + 120; y = np.zeros_like(q); y[:] = sos(q, hi=700); put("mus", np.tanh(y * np.exp(-s * 1.5) * 1.4).astype("float32"), t, .24 * g, 0, .4)
    put("mus", sub(d, 80, hz(root - 12) if root > 30 else hz(root), 7), t, .5 * g, 0, 0)
def impact(t, g=1., gong=True, d=3.):
    for k, a in (("bd", .9), ("bdf", .8), ("big", .8), ("timp", .5)): put("mus", S[k], t, a * g * .62, 0, .5)
    put("sfx", sub(d), t, .6 * g, 0, 0); put("sfx", S["cym"], t, .22 * g, .1, .4)
    if gong: put("mus", S["gong"], t, .4 * g, 0, .4)
def tk(t, g, k="tom", pan=0.): put("mus", S[k], t, g, pan, .4)

# ---------- âm nền ----------
rain = noise(END + 2); r1 = norm(sos(rain, 1200, 9000)) * .5 + norm(sos(rain[::-1], 250, 1200)) * .3
T = np.arange(len(r1)) / SR
lvl = np.interp(T, [0, .8, 4.5, 7, 7.6, 10.4, 11.45, 11.5, 12.95, 13, 20.4, 21.5, 21.55, 22.85, 23.5, 24.5, 26.4, 26.6, 34.4, 34.6, 36.4, 36.6, 44.8, 45, 48.8, 49.2, 52, 52.5], [0, .55, .5, .7, .95, .9, .7, 0, 0, .75, .8, .7, .12, .12, .5, .8, .7, .25, .25, .6, .55, .22, .22, 0, 0, .75, .7, 0])
put("sfx", (r1 * lvl[:, None]).astype("float32"), 0, .17, 0, .1)
for _ in range(260):  # giọt rơi mái tôn
    t = rnd.uniform(.5, 52); g = np.interp(t, T, lvl); d = SEC(.05); put("sfx", (np.sin(2 * np.pi * rnd.uniform(900, 3200) * d) * np.exp(-d * 110)).astype("float32"), t, .035 * g, rnd.uniform(-.9, .9), .6)

# ---------- 0–7: hẻm còn thức rồi tắt đèn ----------
for m, g in ((38, .3), (45, .24), (50, .22), (53, .18), (57, .16)): note(I["vcS"] if m < 52 else I["vaS"], m, .3, 4.6, g * 1.1, (m - 48) / 20, .6, .9, .5)
for t, m in ((.75, 74), (1.5, 81), (2., 82), (2.75, 77), (3.25, 79), (3.5, 77), (4., 76)): note(I["tranhV"], m, t, 2.2, .3, -.25, .75)
for t, m in ((.5, 50), (1., 57), (1.25, 62), (2.5, 46), (3., 53), (3.25, 58), (4., 45)): note(I["tranh"], m, t, 2, .15, .3, .6)
for t in np.arange(1.2, 5, .125):  # loa kéo xa xa cuối hẻm
    y = beep(hz([74, 77, 74, 72, 69, 72, 74, 69][int(t * 4) % 8]), .1); put("sfx", sos(y, 500, 2200), t, .012, .5, 1.6)
for i, t in enumerate((5., 5.5, 6., 6.5)):
    put("sfx", S["brake"], t, .32, (-.4, .4)[i % 2], .6); put("sfx", zap(.3), t, .14, (.3, -.3)[i % 2], .5); impact(t, .5 + .1 * i, False, 1.4)
    for m in (26, 33, 38): note(I["tbnT"] if m > 30 else I["tubaT"], m, t, .5, .5, 0, .6)
    d = SEC(.45); put("sfx", (np.sin(2 * np.pi * np.cumsum(900 * np.exp(-d * 7) + 60) / SR) * np.exp(-d * 5)).astype("float32"), t, .07, 0, .5)
for t in (6.55, 6.62, 6.74, 6.8, 6.9): put("sfx", zap(.07, 100), t, .1, 0, .3)
put("sfx", S["brake"], 7., .4, 0, .8); put("sfx", norm(sos(noise(.25), lo=3000)) * np.exp(-SEC(.25) * 30)[:, None], 7., .22, 0, .5); put("sfx", sub(1.6, 60, 30), 7., .5, 0, 0)

# ---------- 7,5–13: Vua Hết Pin ----------
for t, g in ((7.78, .7), (7.86, .3), (7.96, 1.), (8.05, .4), (8.12, 1.)): put("sfx", zap(.4, 55), t, .22 * g, 0, .6)
for m, k, g in ((26, "cbS", .5), (33, "cbS", .3), (38, "vcR", .2), (39, "vcR", .16)): note(I[k], m, 8., 2.6, g, 0, .5, 1., .3)
put("mus", S["gongs"], 8.2, .3, .3, .7); put("mus", S["bow"], 8.4, .2, -.4, .8); put("mus", S["bdroll"][:int(1.6 * SR)], 9., .3, 0, .4)
hum = SEC(3); put("sfx", sos(signal.sawtooth(2 * np.pi * 50 * hum) + .6 * signal.sawtooth(2 * np.pi * 100.6 * hum), hi=420) * np.minimum(1, hum)[:], 7.95, .06, 0, .3)
put("sfx", riser(1.1), 9.4, .4, 0, .3)
put("sfx", thunder(4), 10.5, .75, .1, .4); put("sfx", thunder(2.5, .8), 10.68, .45, -.4, .4); put("sfx", thunder(2.5, .6), 11.05, .35, .5, .4); impact(10.5, 1.); braam(10.5, 26, 2.6, 1.15)
impact(11.5, .75, False); braam(11.5, 25, 1.9, .8)
for t in (11.9, 12.4): put("sfx", beep(1318, .07), t, .06, 0, .7); put("sfx", beep(1046, .1), t + .1, .06, 0, .7)

# ---------- 13–20,5: gục, rồi nhặt dép ----------
for t, m, g in ((13., 74, .5), (13.75, 69, .42), (14.25, 70, .46), (15., 65, .42), (15.5, 67, .5), (16.25, 62, .4)): note(I["tranhV"], m, t, 2.6, g, -.15, 1.)
for t, m in ((13, 38), (14.25, 34), (15.5, 31)): note(I["piano"], m, t, 2.4, .5, 0, .8); note(I["vcS"], m + 12, t, 1.3, .2, .2, .7, .5)
for i, f in enumerate((880, 660, 440)): put("sfx", beep(f, .08), 13.66 + i * .09, .06, .25, .5)
put("sfx", engine(.85, [(0, 38), (.4, 26), (.55, 34), (.8, 14), (1, 6)]) * np.linspace(1, 0, int(.85 * SR)) ** .6, 14.27, .2, .2, .4)
for t in (15.6, 16.35, 17.1, 17.9): put("mus", S["bd"], t, .42, 0, .3); put("mus", S["bd"], t + .2, .26, 0, .3)
for i in range(7): put("sfx", norm(sos(noise(.16), 300, 2600)) * np.exp(-SEC(.16) * 26)[:, None], 15.7 + i * .33, .05 + .017 * i, .06 * (-1) ** i, .5)
put("sfx", (np.sin(2 * np.pi * np.cumsum(1500 - 900 * np.exp(-SEC(.12) * 40)) / SR) * np.exp(-SEC(.12) * 40)).astype("float32"), 15.62, .14, 0, 1.2)
for m, k in ((62, "vnR"), (57, "vnR"), (50, "vcR"), (45, "vcR")): note(I[k], m, 16.4, 3.55, .2, (m - 54) / 14, .5, 2.6, .05)
for i, t in enumerate(np.arange(18., 19.95, .25)): note(I["vcP"], 38 if i % 4 else 41, t, .2, .32 + .05 * i, 0, .3); note(I["cbP"], 26, t, .2, .3 + .05 * i, 0, .2)
put("sfx", riser(1.4, 300, 7000), 18.55, .3, 0, .2); put("sfx", S["tri"], 19.96, .32, .1, 1.3)

# ---------- 20,5–26,5: phóng dép ----------
put("sfx", whoosh(.7, 180, 1500), 20.45, .4, -.2, .3); put("mus", S["big"], 20.5, .5, 0, .5); put("mus", S["tom"], 20.92, .6, 0, .4); put("sfx", whoosh(.8, 500, 4200, .3), 20.88, .6, .3, .4)
braam(20.5, 26, 1.1, .55)
slow = SEC(1.45); k = slow / 1.45; spin = np.cumsum(np.interp(k, [0, .65, 1], [5, 6, 26])) / SR
wub = sos(noise(1.45), 90, 900) * ((.5 + .5 * np.sin(2 * np.pi * spin)) ** 3)[:, None]; put("sfx", norm(wub) * np.interp(k, [0, .1, 1], [0, .8, 1])[:, None], 21.5, .5, 0, .5)
fire = norm(sos(noise(1.45), 400, 3000)) * (.5 + .5 * np.abs(sos(noise(1.45), hi=18)) / .05).clip(0, 1.4); put("sfx", fire, 21.5, .1, 0, .3)
for m in (26, 38, 45, 51): note(I["vcR"] if m > 36 else I["cbS"], m, 21.5, 1.35, .3, 0, .6, .2, .05)
put("mus", S["bd"], 21.5, .5, 0, .8); put("mus", S["bd"], 22.05, .5, 0, .8); put("mus", S["cres"][-int(1.4 * SR) if len(S["cres"]) < 1.9 * SR else 0:][:int(1.42 * SR)], 21.48, .45, 0, .3); put("sfx", riser(.95, 200, 8000), 21.95, .5, 0, .2)
impact(22.9, 1.25); braam(22.9, 26, 2.2, .9); put("sfx", norm(noise(.12) * np.exp(-SEC(.12) * 55)[:, None]), 22.9, .7, 0, .5); put("sfx", splat(), 22.9, .7, 0, .4); put("mus", S["anvil"], 22.9, .3, .2, .8); put("sfx", thunder(3, .4), 22.92, .5, 0, .4)
ring = SEC(1.5); put("sfx", (np.sin(2 * np.pi * 3950 * ring) * np.exp(-ring * 1.9)).astype("float32"), 23.0, .022, 0, .3)
note(I["tranhR"], 62, 23.9, 1.5, .26, -.3, 1., .4); note(I["vcR"], 38, 24.1, 2.35, .26, 0, .5, 1.6, .03); note(I["vnR"], 69, 24.8, 1.65, .22, .3, .5, 1.2, .03); note(I["vaS"], 61, 25.2, 1.25, .2, -.3, .5, .9, .03)
for i, t in enumerate(np.arange(25.5, 26.48, .0625)): put("mus", S["snR"], t, .03 + .013 * i, .1, .3)
put("mus", S["cres"][:int(1.5 * SR)] if len(S["cres"]) < 1.7 * SR else S["cres"][int(.5 * SR):int(2 * SR)], 25., .5, 0, .3); put("sfx", riser(1.3, 200, 7500), 25.2, .3, 0, .2); put("mus", S["glissU"][:int(.6 * SR)], 25.95, .4, -.2, .6)

# ---------- chủ đề ----------
CH = {"d": (38, (62, 65, 69)), "b": (34, (62, 65, 70)), "g": (31, (62, 67, 70)), "a": (33, (61, 64, 69)), "f": (41, (60, 65, 69)), "c": (36, (60, 64, 67))}
def ost(t0, beats, key, p=1.):
    root, ch = CH[key]; low = root + 12 if root < 36 else root
    for i in range(int(beats * 4)):
        t = t0 + i * .125; a = 1. if i % 4 == 0 else .72 if i % 2 == 0 else .6
        m = [low, low, low + 12, low, low + 7, low, low + 12, low + 3 if key in "dg" else low + 4][i % 8]
        note(I["vcP"], m, t, .12, .5 * a * p, -.3, .22, rel=.08); note(I["vaP"], ch[[0, 2, 1, 2][i % 4]], t, .12, .34 * a * p, .25, .22, rel=.08); note(I["vnP"], ch[[2, 0, 1, 0][i % 4]] + 12, t, .12, .3 * a * p, .45, .25, rel=.08)
        if i % 2 == 0: note(I["cbP"], root if root >= 28 else root + 12, t, .16, .45 * a * p, 0, .15, rel=.08)
        if i % 2 == 0: note(I["tranh"], ch[[0, 1, 2, 1][(i // 2) % 4]] + 12, t, .5, .26 * a * p, -.5, .3)
def drums(t0, beats, p=1.):
    for i in range(int(beats * 4)):
        t = t0 + i * .125; j = i % 16
        if j in (0, 6, 10): tk(t, .62 * p, "big", 0); put("mus", S["bdf"], t, .42 * p, 0, .3)
        if j in (3, 8, 13, 14): tk(t, .4 * p, "tom", -.35)
        if j in (4, 12): tk(t, .5 * p, "tom2", .35); put("mus", S["snR"], t, .34 * p, .15, .35)
        if j in (2, 5, 7, 9, 11, 15): tk(t, .16 * p, "tom3", (.5, -.5)[i % 2])
def pads(t0, d, key, p=1., brass=True):
    root, ch = CH[key]
    for i, m in enumerate(ch):
        note(I["vnS"], m + 12, t0, d, .22 * p, (i - 1) * .5, .5, .08); note(I["vaS"], m, t0, d, .2 * p, (1 - i) * .4, .5, .08)
        if brass: note(I["tbnS"], m - 12, t0, d, .24 * p, (i - 1) * .3, .45, .04)
    note(I["cbS"], root if root >= 28 else root + 12, t0, d, .4 * p, 0, .3, .05); note(I["vcS"], (root + 12 if root < 36 else root), t0, d, .3 * p, -.2, .4, .05)
    if brass: note(I["tubaS"], root if root > 30 else root + 12, t0, d, .4 * p, 0, .35, .03)
def tune(t0, seq, ins, up=0, g=.5, pan=0.):
    for b, m, d in seq: note(ins, m + up, t0 + b * .5, d * .5 * .97, g, pan, .5, .015, .16)
# Motif của game, kéo giãn thành khúc hùng ca: Rê La Si♭ | Fa Sol Fa Mi | ...
M1 = [(0, 62, 1.5), (1.5, 69, .5), (2, 70, 1), (3, 65, 1)]
M2 = [(0, 67, .75), (.75, 65, .75), (1.5, 64, .5), (2, 65, 2)]
M3 = [(0, 69, 1.5), (1.5, 67, .5), (2, 70, 1), (3, 74, 1)]
M4 = [(0, 72, 1.5), (1.5, 70, .5), (2, 69, 2)]
impact(26.5, 1.05); put("sfx", zap(.4, 60), 26.5, .2, 0, .5)
for i in range(9): put("sfx", S["brake"], 26.52 + i * .075, .13 + .012 * i, (-.5, .5)[i % 2], .5)
for i, (k, m) in enumerate(zip("dbga", (M1, M2, M3, M4))):
    t = 26.5 + i * 2; ost(t, 4, k); drums(t, 4, .9); pads(t, 2, k, .85); tune(t, m, I["hornS"], 0, .62, -.2); tune(t, m, I["tbnS"], -12, .4, .2)
    if i: put("mus", S["cym"], t, .24, .2, .4)
    if i > 1: tune(t, m, I["tptS"], 12, .3, .3)
# tiếng từng người
put("sfx", engine(1.5, [(0, 48), (.33, 92), (.36, 70), (.7, 120), (1, 96)]) * np.interp(SEC(1.5), [0, .15, .8, 1.5], [0, 1, .7, .15]), 27.9, .3, -.1, .25); put("sfx", whoosh(.7, 200, 2600, .5), 27.85, .5, -.4, .3); put("sfx", S["scr"][:int(.5 * SR)], 28.05, .16, .3, .3)
put("sfx", whoosh(.5, 400, 3800, .5), 29.78, .5, .1, .3)
for i in range(5): put("sfx", splat(), 30.03 + i * .1, .3, -.3 + i * .18, .4)
put("sfx", S["whistle"][:int(.95 * SR)], 31.42, .34, .05, .7); put("sfx", whoosh(.8, 900, 5000, .2), 31.5, .4, 0, .4); put("mus", S["bd"], 31.5, .7, 0, .4)
for t, p in ((32.78, -.2), (32.92, -.5), (33.06, .2), (33.2, .5)): put("sfx", sub(.6, 120, 45), t, .5, p, .2); put("sfx", norm(sos(noise(.3), 150, 1400)) * np.exp(-SEC(.3) * 14)[:, None], t, .3, p, .4)
put("sfx", whoosh(.5, 3000, 300, .7), 32.35, .4, 0, .3)
# 34,5: lặng, tiếng cục phát sóng
put("mus", S["bd"], 34.5, .5, 0, .8)
for t, m in ((34.75, 86), (35.25, 81), (35.75, 82), (36., 84)): note(I["tranh"], m, t, 1.2, .2, .2, 1.)
for i, m in enumerate((86, 90, 93, 98)): put("sfx", beep(hz(m), .06, .25), 36.12 + i * .06, .06, 0, .8)
put("sfx", riser(.45, 500, 7000), 36.05, .4, 0, .2)
for i in range(4): tk(36.25 + i * .0625, .25 + .12 * i, "tom2", 0)
# 36,5: cả hẻm bước ra
impact(36.5, 1.1)
for t, b, k, m in ((36.5, 4, "d", M1), (38.5, 4, "b", M2)):
    ost(t, b, k, 1.1); drums(t, b, 1.); pads(t, b * .5, k, 1.); tune(t, m, I["hornS"], 0, .7, -.2); tune(t, m, I["tptS"], 12, .45, .25); tune(t, m, I["tbnS"], -12, .5, .1); tune(t, m, I["vnS"], 12, .3, .4)
ost(41, 3, "f", 1.1); drums(41, 3, 1.05); pads(41, 1., "f", 1.); pads(42, .48, "c", 1.1); tune(41, [(0, 69, .75), (.75, 72, .75), (1.5, 74, .5), (2, 76, 1)], I["tptS"], 0, .5, .2); tune(41, [(0, 69, .75), (.75, 72, .75), (1.5, 74, .5), (2, 76, 1)], I["hornS"], -12, .6, -.2)
for t in (39., 39.5, 40., 41., 41.5): put("mus", S["bdf"], t, .55, 0, .4); put("mus", S["cym"], t, .16, .2, .4); put("sfx", whoosh(.35, 500, 4000, .75), t - .28, .26, (-.5, .5)[int(t * 2) % 2], .2)
for i in range(6): put("sfx", sub(.25, 110, 50, 20), 39. + i * .083, .4, (-.3, .3)[i % 2], .2)
gr = SEC(.55); put("sfx", np.tanh(sos(signal.sawtooth(2 * np.pi * np.cumsum(95 - 40 * gr / .55 + 8 * np.sin(gr * 60)) / SR), 80, 1500) * 3).astype("float32") * np.exp(-gr * 3), 39.0, .22, 0, .5)
put("sfx", thunder(1.6, 1.2), 39.5, .6, .2, .4); put("sfx", thunder(1.3, 1.), 39.72, .4, -.3, .4)
dr = SEC(.55); [put("sfx", sos(signal.sawtooth(2 * np.pi * np.cumsum(f * (1 + .06 * np.sin(dr * 40 + f))) / SR), 200, 3000) * np.sin(np.pi * dr / .55), 39.98, .05, p, .3) for f, p in ((180, -.6), (221, .5), (262, 0.))]
put("sfx", splat(), 41.18, .75, .3, .4); put("mus", S["brake"], 41.18, .35, .3, .5); put("sfx", sub(.8), 41.18, .55, 0, 0)
for t in (40.5, 42.5): impact(t, .95, False, 1.6); braam(t, 29 if t > 41 else 26, .9, .6)
# Trong chiếc điện thoại là nhạc chíp nguyên bản của game.
chip = [62, None, None, 62, 69, 70, None, None, 65, None, None, 67, 65, None, None, 64]
for i in range(8):
    if chip[i]: put("sfx", beep(hz(chip[i] + 12), .11, .25), 41.5 + i * .125, .07, 0, .1)
# 43: dồn sức
for i, (m, k) in enumerate(((38, "vcR"), (50, "vcR"), (57, "vnR"), (62, "vnR"), (69, "vnR"), (74, "vnR"))): note(I[k], m, 43., 1.55, .34, (i - 2.5) / 4, .4, .5, .03)
for i, t in enumerate((43., 43.25, 43.5, 43.75, 44., 44.125, 44.25, 44.375)):
    tk(t, .4 + .05 * i, "big"); note(I["hornT"], 62 + [0, 0, 3, 3, 5, 7, 8, 11][i], t, .2, .55, -.2, .4); note(I["tbnT"], 50 + [0, 0, 3, 3, 5, 7, 8, 11][i], t, .2, .55, .2, .4)
for i, t in enumerate(np.arange(43., 44.5, .0625)): put("mus", S["snR"], t, .08 + .014 * i, .1, .3)
el = SEC(1.5); put("sfx", sos(signal.sawtooth(2 * np.pi * np.cumsum(60 + 240 * (el / 1.5) ** 2) / SR) * (.6 + .4 * signal.square(2 * np.pi * 23 * el)), 120, 5000) * (el / 1.5) ** .7, 43.1, .16, 0, .4)
put("sfx", riser(1.45, 150, 9000), 43.12, .6, 0, .2); put("sfx", whoosh(.55, 300, 5000, .85), 44.08, .7, 0, .3)
impact(44.6, 1.35); put("sfx", thunder(3, .8), 44.6, .8, 0, .4); put("sfx", norm(noise(.15) * np.exp(-SEC(.15) * 45)[:, None]), 44.6, .8, 0, .4)
# 45,5: tên phim
rev = S["gong"][:int(1.1 * SR)][::-1] * (np.linspace(0, 1, int(1.1 * SR)) ** 2.5)[:, None]; put("mus", rev, 44.4, .55, 0, .3)
for _ in range(70): put("sfx", S["anvil"][:int(.12 * SR)], 45. + .5 * rnd.random() ** .6, .025, rnd.uniform(-.8, .8), .5)
impact(45.5, 1.3); braam(45.5, 26, 3.6, 1.25); put("mus", S["gong"], 45.5, .5, 0, .6)
for i, m in enumerate((50, 57, 62, 69, 74)): note(I["hornS"] if m < 64 else I["tptS"], m, 45.5, 1.4, .42, (i - 2) / 4, .6, .02, .4); note(I["vnS"] if m > 56 else I["vcS"], m, 45.5, 1.45, .3, (2 - i) / 4, .6, .02, .4)
tune(47., [(0, 62, .5), (.5, 69, .5), (1, 74, 2.2)], I["hornS"], 0, .6, 0); tune(47., [(0, 62, .5), (.5, 69, .5), (1, 74, 2.2)], I["tptS"], 0, .34, .2)
for i, m in enumerate((38, 50, 57, 62, 66, 69)): note((I["cbS"], I["vcS"], I["vaS"], I["vnS"], I["vnS"], I["vnS"])[i], m, 47.5, 1.15, .34, (i - 3) / 5, .7, .05, .5)
put("mus", S["timp2"], 47.5, .5, 0, .5); put("mus", S["cym"], 47.5, .25, .2, .5); note(I["tubaS"], 38, 47.5, 1.1, .5, 0, .5, .02, .4); put("mus", S["glissD"][:int(1.6 * SR)], 47.6, .22, -.3, .9)
# ---------- câu chốt ----------
bz = SEC(3.1); put("sfx", sos(signal.sawtooth(2 * np.pi * 100 * bz) * (rnd.random(len(bz)) < .6), 150, 2500) * np.minimum(1, bz * 5), 49.1, .012, 0, .3)
for t in (49.2, 50., 50.8, 51.6):  # dế
    for j in range(3): d = SEC(.045); put("sfx", (np.sin(2 * np.pi * 4350 * d) * np.sin(np.pi * d / .045)).astype("float32"), t + j * .07, .03, .6, .5)
for t, m in ((51.15, 74), (51.4, 81), (51.65, 86)): note(I["tranh"], m, t, 1.2, .34, 0, .9)
note(I["vcP"], 50, 51.65, .3, .5, 0, .6); note(I["cbP"], 38, 51.65, .3, .6, 0, .5); put("sfx", beep(1318, .06), 52., .05, 0, .6); put("sfx", beep(1046, .09), 52.1, .05, 0, .6)

# ---------- thoại ----------
import librosa
PICK = {"ba_hem": "Mỹ-Duyên__1", "ba_mot": "Mỹ-Duyên__4", "ba_du": "Mỹ-Duyên__1", "ba_dau": "Mỹ-Duyên__1", "ba_bieu": "Mỹ-Duyên__3", "pin": "Đức-Trí__0", "sau_toi": "Thái-Sơn__0", "co_xoi": "Thục-Đoan__0", "tren": "Đức-Trí__1", "cu": "Thùy-Dung__3", "sau_o": "Thái-Sơn__1"}
def say(key):
    y, _ = librosa.load(VOICE / (f"{key}.wav" if EN else f"{key}__{PICK[key]}.wav"), sr=SR); y = librosa.effects.trim(y, top_db=38)[0]; f = int(.012 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f); return y.astype("float32")
def comp(y, k=2.2):  # nén nhẹ cho lời dày và gần
    e = np.sqrt(uniform_filter1d(y ** 2, int(.02 * SR))) + 1e-4; g = (e / e.max() + .06) ** (1 / k - 1); return norm(y * uniform_filter1d(g, int(.01 * SR)))
def ps(y, n):  # đổi cao độ bằng Rubber Band trong ffmpeg: giữ phụ âm và dấu rõ hơn hẳn librosa
    r = subprocess.run([FF, "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"rubberband=pitch={2 ** (n / 12)}:pitchq=quality:window=short", "-f", "f32le", "-"], input=y.astype("float32").tobytes(), capture_output=True, check=True)
    return np.frombuffer(r.stdout, "float32").copy()
vo = np.zeros(N + SR * 8, "float32"); dur = {}
for d in CUT:
    y = say(d["key"]); who = d["who"]; t = d["from"] - (.17 if d["key"] == "ba_bieu" and not EN else 0); dur[d["key"]] = round(len(y) / SR, 2); g, w = .62, .12
    if who == "ba": y = comp(sos(ps(y, -1.5), lo=90), 1.5); g = {"ba_bieu": .98, "ba_du": .8, "ba_dau": .8}.get(d["key"], .7); w = .05 if d["key"] == "ba_bieu" else .1
    elif who == "dan":  # người dẫn trailer: trầm, sát micrô, vang rộng phía sau
        y = ps(y, -1.); y = comp(y, 2.) + .55 * sos(y, 70, 210) + .25 * sos(y, 2500, 7000); y = np.tanh(norm(y) * 1.3); g, w = .92, .16
    elif who == "pin":
        y = librosa.effects.time_stretch(y, rate=.92); a, b = ps(y, -3), ps(y, -12); y = comp(sos(a, lo=70)) + comp(sos(b, hi=420)) * .3; y = y + .5 * sos(y, 1500, 5000); y = np.tanh(y * 1.5); s = SEC(len(y) / SR)[:len(y)]; y = y * (1 + .05 * np.sign(np.sin(2 * np.pi * 50 * s[:len(y)]))) if len(s) >= len(y) else y; y = sos(y, lo=45); g, w = .84, .2
    elif who == "cu": y = ps(y, 3.5); y = np.round(comp(sos(y, 260, 7000), 1.6) * 40) / 40; g, w = .8, .06
    elif who == "tren":
        z = np.zeros(len(y) + int(.12 * SR), "float32")
        for q, (n, dl) in enumerate(((0, 0), (-2, .012), (3.5, .018), (6, .024))): v = comp(ps(y, n)); i = int(dl * SR); z[i:i + len(v)] += v * (1., .34, .3, .26)[q]
        y = z; g, w = .8, .16
    else: y = comp(sos(y, lo=95)); g, w = (.55, .1) if d["key"] == "sau_o" else (.95, .12)
    y = norm(y).astype("float32"); put("vox", y, t, g, 0, w); i = int(t * SR); vo[i:i + len(y)] += np.abs(y)
print("độ dài thoại", dur, flush=True)

# ---------- phòng vang và ghép ----------
def hall(d=3.2, pre=.028, damp=3200):
    n = int(d * SR); t = np.arange(n) / SR; y = rnd.standard_normal((n, 2)) * np.exp(-t * 6.9 / d)[:, None]; dark = sos(y, hi=damp) + .35 * sos(y, lo=damp) * np.exp(-t * 3)[:, None]
    dark = sos(dark, lo=110); dark /= np.sqrt((dark ** 2).sum(0)); return np.concatenate([np.zeros((int(pre * SR), 2)), dark]).astype("float32")
def wetf(b, ir): return np.stack([signal.oaconvolve(bus[b][:, c], ir[:, c])[:N + SR * 8] for c in (0, 1)], 1)
big = hall(); room = hall(1.5, .012, 4500)
mus = bus["mus"] + wetf("musw", big) * .75; sfx = bus["sfx"] + wetf("sfxw", big) * .6; vox = bus["vox"] + wetf("voxw", big) * .5 + 0
duck = uniform_filter1d(np.minimum(1, uniform_filter1d(vo, int(.12 * SR)) * 7), int(.14 * SR))[:, None]
act = np.interp(np.arange(len(mus)) / SR, [0, 4.6, 5, 12.9, 13, 20.4, 20.5, 26.3, 26.5, 36.3, 36.5, 48.9, 49], [.42, .42, .8, .8, .55, .62, .85, .75, 1.18, 1.15, 1.25, 1.1, .8])[:, None]
mix = mus * act * (1 - .74 * duck) * .8 + sfx * (1 - .7 * duck) * .95
# Những nhịp lặng: cắt hẳn đuôi vang để khoảng im có sức nặng.
t = np.arange(len(mix)) / SR
gate = np.interp(t, [7.18, 7.5, 7.7, 7.75, 20.05, 20.3, 20.42, 20.46, 26.44, 26.47, 26.5, 26.501, 40.78, 40.9, 40.99, 41., 42.78, 42.9, 42.99, 43., 44.86, 45., 45.4, 45.47, 48.6, 49.1, 49.15], [1, .5, .6, 1, 1, .25, .25, 1, 1, .1, .1, 1, 1, .25, .25, 1, 1, .25, .25, 1, 1, .32, .6, 1, 1, .45, 1])
mix = (mix * gate[:, None] + vox * 1.2)[:N]
mix = sos(mix, lo=26); mid, side = mix.mean(1), (mix[:, 0] - mix[:, 1]) / 2; side = sos(side, lo=130); mix = np.stack([mid + side, mid - side], 1)
mix *= .66 / np.percentile(np.abs(mix), 99.7); mix = np.tanh(mix * 1.05)
up = signal.resample_poly(mix, 4, 1, axis=0); pk = np.abs(up).max(1).reshape(-1, 4).max(1); L = int(.004 * SR); lim = .84
g = np.minimum(1, lim / np.maximum(pk, 1e-6)); g = minimum_filter1d(g, 2 * L + 1); g = uniform_filter1d(g, L); mix = mix * g[:, None]
f = int(.35 * SR); mix[-f:] *= np.linspace(1, 0, f)[:, None]
wavfile.write(OUT, SR, (mix * 32767).astype("int16")); print("xong", OUT, "đỉnh", round(20 * np.log10(np.abs(mix).max()), 2), "dBFS")
