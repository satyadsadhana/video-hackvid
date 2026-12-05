"""Generate the MOVA narration with ElevenLabs.

Reads the scene texts from VO_naskah_elevenlabs.md (the code block under each "### sX" heading),
writes assets/vo/<scene>.mp3 plus <scene>.json (character timings, used to time the scenes).
The API key comes from the ELEVENLABS_API_KEY environment variable (process or Windows user
variable); it is never printed or written anywhere.

usage: python tools/vo_generate.py s6b            # one scene
       python tools/vo_generate.py all            # every scene
"""
import base64, json, os, re, subprocess, sys, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = os.path.join(os.path.dirname(ROOT), "VO_naskah_elevenlabs.md")
OUT = os.path.join(ROOT, "assets", "vo", "raw")  # vo_pace.py writes the final files one level up
VOICE = "q8qwd1jY2jS3AWOBeq25"  # Pratama (Voice Library), chosen 2026-12-05; was zETfElb2FudcOeiDMlfX (Mike Indo, noisy instant clone)
MODEL = "eleven_v3"  # chosen 2026-12-05 (sample B): more natural, expressive delivery
ORDER = ["s1", "s2", "s3", "s4", "s5", "s6a", "s6b", "s7", "s8", "s9", "s10"]
SETTINGS = {"stability": 0.5, "similarity_boost": 0.75}  # v3 "Natural"; v2 used stability 0.55, style 0.15, speed 0.9


# how a word must sound: the script keeps the real spelling, the request gets the spoken one
SAY = {"MOVA": "Muva"}  # "moo-va", not "moh-va" (user, 2026-12-05)


def spoken(text):
    for k, v in SAY.items():
        text = text.replace(k, v)
    return text


def api_key():
    k = os.environ.get("ELEVENLABS_API_KEY")
    if not k and os.name == "nt":
        import winreg
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as h:
                k = winreg.QueryValueEx(h, "ELEVENLABS_API_KEY")[0]
        except OSError:
            k = None
    if not k:
        sys.exit("ELEVENLABS_API_KEY tidak ditemukan")
    return k.strip()


def texts():
    md = open(SCRIPT, encoding="utf-8").read()
    out = {}
    for m in re.finditer(r"^### (s\w+) .*?\n```\n(.*?)\n```", md, re.S | re.M):
        out[m.group(1)] = " ".join(line.strip() for line in m.group(2).splitlines() if line.strip())
    return out


def tts(scene, all_texts, key):
    i = ORDER.index(scene)
    body = {
        "text": all_texts[scene],
        "model_id": MODEL,
        "voice_settings": SETTINGS,
        # neighbouring scenes keep the delivery continuous across files
        "previous_text": all_texts[ORDER[i - 1]] if i > 0 else None,
        "next_text": all_texts[ORDER[i + 1]] if i + 1 < len(ORDER) else None,
    }
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps(body).encode(),
        headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            res = json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"{scene}: HTTP {e.code} {e.read()[:300].decode(errors='replace')}")
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, scene + ".mp3"), "wb").write(base64.b64decode(res["audio_base64"]))
    al = res.get("alignment") or {}
    json.dump({"text": all_texts[scene], "alignment": al}, open(os.path.join(OUT, scene + ".json"), "w", encoding="utf-8"), ensure_ascii=False)
    end = (al.get("character_end_times_seconds") or [0])[-1]
    print(f"{scene}: {end:.2f} s")


def split(text):
    """Sentences end at . or ? (a colon stays inside its sentence)."""
    return [x.strip() for x in re.findall(r'.+?[.?](?:["”])?(?=\s|$)', text)]


def bounds(path):
    """First and last moment of speech. v3 timestamps span the whole file, so measure the audio."""
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], capture_output=True, text=True).stdout)
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "silencedetect=n=-42dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    start = en[0] if st and st[0] < 0.01 and en else 0.0
    end = st[-1] if st and (len(en) < len(st)) else dur
    return round(start, 3), round(end, 3)


def tts_sentences(scene, all_texts, key):
    """One request per sentence: with no next_text the model closes every sentence with a full
    falling cadence instead of the running-on intonation it uses mid-paragraph."""
    i = ORDER.index(scene)
    sents = split(all_texts[scene])
    assert " ".join(sents) == all_texts[scene], scene
    before = all_texts[ORDER[i - 1]] if i > 0 else ""
    meta = []
    for k, sent in enumerate(sents):
        body = {"text": spoken(sent), "model_id": MODEL, "voice_settings": SETTINGS}
        if MODEL != "eleven_v3":  # v3 does not accept request stitching
            body["previous_text"] = (before + " " + " ".join(sents[:k])).strip()[-600:] or None
        req = urllib.request.Request(
            f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
            data=json.dumps(body).encode(),
            headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                res = json.load(r)
        except urllib.error.HTTPError as e:
            sys.exit(f"{scene}.{k}: HTTP {e.code} {e.read()[:300].decode(errors='replace')}")
        name = f"{scene}_{k + 1}"
        open(os.path.join(OUT, name + ".mp3"), "wb").write(base64.b64decode(res["audio_base64"]))
        a, b = bounds(os.path.join(OUT, name + ".mp3"))
        meta.append({"file": name + ".mp3", "text": sent, "speech_start": a, "speech_end": b})
    json.dump(meta, open(os.path.join(OUT, scene + ".sentences.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(scene, len(meta), "kalimat", round(sum(m["speech_end"] - m["speech_start"] for m in meta), 1), "s")


if __name__ == "__main__":
    t, k = texts(), api_key()
    args = sys.argv[1:]
    per_sentence = "--sentences" in args
    args = [a for a in args if a != "--sentences"]
    for sc in (ORDER if args == ["all"] else args):
        (tts_sentences if per_sentence else tts)(sc, t, k)
