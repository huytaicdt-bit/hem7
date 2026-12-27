"""Tải các mẫu nhạc cụ CC0 dùng cho nhạc trailer (khoảng 830 MB).

    python trailer/samples.py <thư mục tải>

Mẫu nằm trong <thư mục tải>/samples, là tham số đầu của score.py.
"""
import json, sys, urllib.request, urllib.parse, concurrent.futures as cf
from pathlib import Path
D = Path(sys.argv[1]); S = D / "samples"
V = "VSCO 1 Percussion/"
A = "Idiophones/Struck Idiophones/"
VSCO = {  # thư mục -> hàm lọc tên
    "Brass/F Horn/sus": lambda n: "_v3_" in n or "_v4_" in n or "D4_v1" in n or "F4_v1" in n or "_v2_" in n,
    "Brass/F Horn/stac": lambda n: "_v3_" in n or "_v2_" in n,
    "Brass/Tenor Trombone/sus": lambda n: "_v3_" in n or "_v2_" in n,
    "Brass/Tenor Trombone/stac": lambda n: "_v4_" in n,
    "Brass/Tuba/sus": lambda n: "_v3_" in n,
    "Brass/Tuba/stac": lambda n: "_v2_" in n and ("rr1" in n or "rr2" in n),
    "Brass/Trumpet/sus": lambda n: "_v3_" in n,
    "Brass/Trumpet/stac": lambda n: "_v3_" in n,
    "Strings/Cello Section/spic": lambda n: "_v2_" in n,
    "Strings/Cello Section/susvib": lambda n: True,
    "Strings/Cello Section/trem": lambda n: "_v2_" in n,
    "Strings/Viola Section/spic": lambda n: "_v2_" in n,
    "Strings/Viola Section/susvib": lambda n: "_v2_" in n,
    "Strings/Violin Section/Spic": lambda n: "_v2_" in n,
    "Strings/Violin Section/susVib": lambda n: "_v2" in n,
    "Strings/Violin Section/Trem": lambda n: "_v2" in n,
    "Strings/Solo Contrabass/SusVib": lambda n: "_v3_" in n,
    "Strings/Solo Contrabass/Spic": lambda n: "_v3_" in n,
    "Percussion/Timpani": lambda n: "_v4_" in n or "Timpani1_Hit_v3" in n,
    "Percussion/Timpani/Rolls": lambda n: "v5" in n or "5_Roll_v4" in n,
    V + "varMetal/Gong": lambda n: n[:-4] in ("gong_hit_fff", "gong_hit_ff", "gong_hit_p", "gong_scrape_1", "gong_scrape_2", "gong_scrape_3", "gong_roll_medium_ff"),
    V + "varMetal/triangle/1": lambda n: "hit_mf" in n,
    V + "varMetal/Cymbals/susp": lambda n: "roll" in n or "scrape" in n,
    V + "drums/bass": lambda n: "fff" in n or "_ff" in n or "roll" in n,
    V + "drums/other/ethnic/giant/mallet": lambda n: True,
    V + "drums/other/ethnic/giant/sticks": lambda n: True,
}
VCSL = {
    "Chordophones/Zithers/Dan Tranh/Normal": lambda n: True,
    "Chordophones/Zithers/Dan Tranh/Gliss": lambda n: True,
    "Chordophones/Zithers/Dan Tranh/Tremolo": lambda n: True,
    "Chordophones/Zithers/Dan Tranh/Vibrato": lambda n: True,
    "Membranophones/Struck Membranophones/Bass Drum 2": lambda n: "hit" in n or "roll_ff" in n or "cresc" in n,
    "Membranophones/Struck Membranophones/Legacy Toms/tenor_lower": lambda n: "_f" in n,
    "Membranophones/Struck Membranophones/Frame Drum": lambda n: "L_Hit" in n,
    A + "Anvil": lambda n: True,
    A + "Tubular Bells 1": lambda n: "_f" in n,
    A + "Gong 1": lambda n: True,
    A + "Suspended Cymbal 1": lambda n: "cresc" in n or "bow" in n or "scrape" in n,
    A + "Clash Cymbals 1": lambda n: "ff" in n,
    A + "Brake Drum": lambda n: "v3" in n,
    "Aerophones/Edge-blown Aerophones/Ball Whistle": lambda n: True,
    "Chordophones/Zithers/Grand Piano, Kawai/Sustains": lambda n: "_v3_" in n,
    "Membranophones/Struck Membranophones/Snare Drum, Rope Tension/Low": lambda n: True,
}
D.mkdir(parents=True, exist_ok=True)
jobs = []
for repo, tree, want in (("VSCO-2-CE", "vsco.json", VSCO), ("VCSL", "vcsl.json", VCSL)):
    if not (D / tree).exists():
        (D / tree).write_bytes(urllib.request.urlopen(f"https://api.github.com/repos/sgossner/{repo}/git/trees/master?recursive=1", timeout=60).read())
    for t in json.loads((D / tree).read_text(encoding="utf-8"))["tree"]:
        folder, _, name = t["path"].rpartition("/")
        if t["type"] == "blob" and name.lower().endswith(".wav") and folder in want and want[folder](name):
            jobs.append((repo, t["path"], t["size"]))
print(len(jobs), "tệp", round(sum(j[2] for j in jobs) / 1e6), "MB", flush=True)

def get(j):
    repo, path, size = j
    out = S / repo / path.replace("/", "~")
    if out.exists() and out.stat().st_size == size:
        return 0
    out.parent.mkdir(parents=True, exist_ok=True)
    u = f"https://raw.githubusercontent.com/sgossner/{repo}/master/" + urllib.parse.quote(path)
    for k in range(4):
        try:
            b = urllib.request.urlopen(u, timeout=60).read()
            if len(b) == size:
                out.write_bytes(b); return 0
        except Exception as e:
            err = e
    print("hỏng", path, flush=True); return 1

with cf.ThreadPoolExecutor(8) as ex:
    print("lỗi:", sum(ex.map(get, jobs)))
