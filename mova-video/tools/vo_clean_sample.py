"""Samples to make the narration sound cleaner (s1 text). Writes assets/vo/samples_clean/*.mp3.

The voice is an instant clone, which copies the noise and grit of its source recording.
Levers tried: lower similarity_boost (copies less of the source), the Robust stability,
ElevenLabs Voice Isolator, and an ffmpeg clean-up chain (see CLEAN).
"""
import json, os, subprocess, sys, urllib.request, urllib.error, uuid

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import vo_generate as v

OUT = os.path.join(v.ROOT, "assets", "vo", "samples_clean")
TEXT = v.texts()["s1"]
# rumble cut, light denoise, tame 3-6 kHz grit, de-ess, soften the top, gentle compression, even loudness
CLEAN = ("highpass=f=85,afftdn=nf=-30:nr=12:tn=1,equalizer=f=4200:t=q:w=1.2:g=-3,deesser=i=0.4,"
         "highshelf=f=9000:g=-3,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,"
         "loudnorm=I=-18:TP=-1.5:LRA=8")


def tts(name, model, settings):
    body = {"text": TEXT, "model_id": model, "voice_settings": settings}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{v.VOICE}?output_format=mp3_44100_128",
                                 data=json.dumps(body).encode(), headers={"xi-api-key": KEY, "Content-Type": "application/json"})
    p = os.path.join(OUT, name + ".mp3")
    with urllib.request.urlopen(req, timeout=180) as r:
        open(p, "wb").write(r.read())
    return p


def isolate(src, name):
    b = uuid.uuid4().hex
    data = (f"--{b}\r\nContent-Disposition: form-data; name=\"audio\"; filename=\"a.mp3\"\r\nContent-Type: audio/mpeg\r\n\r\n").encode() \
        + open(src, "rb").read() + f"\r\n--{b}--\r\n".encode()
    req = urllib.request.Request("https://api.elevenlabs.io/v1/audio-isolation", data=data,
                                 headers={"xi-api-key": KEY, "Content-Type": f"multipart/form-data; boundary={b}"})
    p = os.path.join(OUT, name + ".mp3")
    with urllib.request.urlopen(req, timeout=180) as r:
        open(p, "wb").write(r.read())
    return p


def clean(src, name):
    p = os.path.join(OUT, name + ".mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", CLEAN, "-ar", "44100", "-b:a", "192k", p], check=True)
    return p


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    KEY = v.api_key()
    steps = [
        ("1_sekarang", lambda: tts("1_sekarang", "eleven_v3", {"stability": 0.5, "similarity_boost": 0.8})),
        ("2_sekarang_dibersihkan", lambda: clean(os.path.join(OUT, "1_sekarang.mp3"), "2_sekarang_dibersihkan")),
        ("3_v3_sim050", lambda: tts("3_v3_sim050", "eleven_v3", {"stability": 0.5, "similarity_boost": 0.5})),
        ("4_v3_sim050_dibersihkan", lambda: clean(os.path.join(OUT, "3_v3_sim050.mp3"), "4_v3_sim050_dibersihkan")),
        ("5_v3_isolator", lambda: isolate(os.path.join(OUT, "3_v3_sim050.mp3"), "5_v3_isolator")),
        ("6_v3_isolator_dibersihkan", lambda: clean(os.path.join(OUT, "5_v3_isolator.mp3"), "6_v3_isolator_dibersihkan")),
    ]
    only = sys.argv[1:]
    for name, fn in steps:
        if only and name not in only:
            continue
        try:
            fn(); print(name, "ok")
        except urllib.error.HTTPError as e:
            print(name, "HTTP", e.code, e.read()[:200].decode(errors="replace"))
