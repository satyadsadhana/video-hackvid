"""Short A/B/C voice samples (s1 text) to choose a more expressive delivery. Writes assets/vo/samples/*.mp3."""
import json, os, sys, urllib.request, urllib.error

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import vo_generate as v

OUT = os.path.join(v.ROOT, "assets", "vo", "samples")
TEXT = v.texts()["s1"]
TAGGED = ("[thoughtful] Kamis pagi pukul delapan lewat dua belas, Pak Budi sedang latihan di rumah. "
          "[serious] Di repetisi ketujuh, badannya condong empat belas derajat. "
          "[concerned] Pendampingnya tidak sadar, dan fisioterapisnya sedang di klinik. "
          "[curious] Lalu, siapa yang tahu?")
SAMPLES = {
    "A_v2_ekspresif": {"text": TEXT, "model_id": "eleven_multilingual_v2",
                       "voice_settings": {"stability": 0.32, "similarity_boost": 0.8, "style": 0.5, "use_speaker_boost": True, "speed": 0.92}},
    "B_v3_natural": {"text": TEXT, "model_id": "eleven_v3", "voice_settings": {"stability": 0.5, "similarity_boost": 0.8}},
    "C_v3_bercerita": {"text": TAGGED, "model_id": "eleven_v3", "voice_settings": {"stability": 0.0, "similarity_boost": 0.8}},
}

os.makedirs(OUT, exist_ok=True)
key = v.api_key()
for name, body in SAMPLES.items():
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{v.VOICE}?output_format=mp3_44100_128",
                                 data=json.dumps(body).encode(), headers={"xi-api-key": key, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            open(os.path.join(OUT, name + ".mp3"), "wb").write(r.read())
        print(name, "ok")
    except urllib.error.HTTPError as e:
        print(name, "HTTP", e.code, e.read()[:200].decode(errors="replace"))
