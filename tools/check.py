"""Verify links, timeline, image dimensions, and sound in the exported course."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]


class References(HTMLParser):
    def __init__(self, f):
        super().__init__()
        self.f = f
        self.feed(f.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        for key, url in attrs:
            if key not in ("href", "src") or not url:
                continue
            u = urlsplit(url)
            if not u.scheme and not u.netloc:
                dest = self.f.parent / unquote(u.path)
                assert dest.exists(), (self.f, url)


def check_term_art():
    # terms.js builds these URLs on demand, so the HTML link check cannot see them.
    terms = (ROOT / "src/terms-data.js").read_text(encoding="utf-8")
    ids = re.findall(r"""\bid\s*:\s*['"]([\w-]+)['"]""", terms)
    assert ids and len(set(ids)) == len(ids), "Missing or duplicate glossary IDs"
    for term in ids:
        image = ROOT / "figures/terms" / f"{term}.webp"
        stream = subprocess.check_output([
            "ffprobe", "-v", "error", "-select_streams", "v:0", "-of", "csv=p=0",
            "-show_entries", "stream=codec_name,width,height", str(image),
        ], text=True)
        codec, width, height = stream.strip().split(",")
        assert codec == "webp" and abs(int(width) / int(height) - 16 / 9) < 0.02, image
    print(len(ids), "glossary illustrations")


def main():
    check_term_art()
    for folder in ("guide", "video", "cases", ".github", "."):
        pattern = "*.html" if folder == "." else "**/*.html"
        for path in (ROOT / folder).glob(pattern):
            if "node_modules" not in path.parts and ".venv" not in path.parts:
                References(path)
    chapters = json.loads((ROOT / "video/src/timing.json").read_text())
    assert [c['id'] for c in chapters] == '01 01A 02 03 04 05 05A 05B 06 07 08 09 10 11 12'.split()
    source = (ROOT / "src/inventory.js").read_text().split("=", 1)[1].strip().rstrip(";")
    assert json.loads(source) == json.loads((ROOT / "cases/cutmac/inventory.json").read_text())
    for qr in ("repo", "course"):
        assert (ROOT / f"media/{qr}.png").is_file()
    count = 0
    for num, ch in enumerate(chapters, 1):
        assert ch["start"] == count
        count += ch["n"]
        assert ch["n"] < 1800
        assert (ROOT / f"figures/{ch['id']}.svg").exists()
        for shot in ch["shots"]:
            assert (ROOT / "video/public" / shot["file"]).exists()
    assert chapters[-1]["n"] == 900
    assert [s["start"] for s in chapters[-1]["shots"]] == list(range(0,900,150))
    samples = [{"id": "caption-"+side, "n": 150} for side in ("A", "B")] + [{"id": "sample", "n": 150}]
    for ch in chapters + [{"n": count}] + samples:
        stem = ch.get("id", "course")
        folder = "cases/agents" if stem.startswith("caption-") else "media"
        if stem == "sample":
            folder = "cases/planning"
        file = ROOT / folder / f"{stem}.mp4"
        info = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-of", "json", "-show_streams", str(file)]))
        v, = [s for s in info["streams"] if s["codec_type"]=="video"]
        a, = [s for s in info["streams"] if s["codec_type"]=="audio"]
        assert (v["width"],v["height"])==((3840,2160) if stem=="12" else (1920,1080))
        assert v["codec_name"]=="h264" and a["codec_name"]=="aac"
        assert int(v["nb_frames"])==ch["n"] and v["avg_frame_rate"]=="30/1"
        assert abs(float(a["duration"])-float(v["duration"]))<0.06
        print(stem, v["width"], v["height"], v["nb_frames"], "frames + AAC")
    print("OK")


if __name__ == "__main__":
    main()
