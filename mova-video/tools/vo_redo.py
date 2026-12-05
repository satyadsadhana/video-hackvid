"""Regenerate only some narration sentences, keeping every other file as it is.

Each new sentence is written untouched to assets/vo/raw_pratama_slow/ and sped up by TEMPO into
assets/vo/raw/ (Pratama speaks ~8% slower than the visual beats allow). Both sentences.json files
are updated. Then run vo_place.py and sfx_place.py.

usage: python tools/vo_redo.py s1              # a whole scene (also when its sentence count changed)
       python tools/vo_redo.py s4:1 s10:2      # single sentences (1-based)
       python tools/vo_redo.py --say           # every sentence that holds a word from vo_generate.SAY
"""
import base64, json, os, subprocess, sys, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import vo_generate as v

SLOW = os.path.join(v.ROOT, "assets", "vo", "raw_pratama_slow")
FAST = os.path.join(v.ROOT, "assets", "vo", "raw")
TEMPO = 1.08


def tts(text, key):
    body = {"text": v.spoken(text), "model_id": v.MODEL, "voice_settings": v.SETTINGS}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{v.VOICE}/with-timestamps?output_format=mp3_44100_128",
                                 data=json.dumps(body).encode(), headers={"xi-api-key": key, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=180) as r:
        return base64.b64decode(json.load(r)["audio_base64"])


def redo(scene, idxs, texts, key):
    sents = v.split(texts[scene])
    metas = {}
    for d in (SLOW, FAST):
        p = os.path.join(d, scene + ".sentences.json")
        old = json.load(open(p, encoding="utf-8")) if os.path.exists(p) else []
        if len(old) != len(sents):  # sentence count changed: rebuild the whole scene
            idxs = list(range(len(sents)))
            old = [None] * len(sents)
        metas[d] = old
    for k in idxs:
        name = f"{scene}_{k + 1}.mp3"
        open(os.path.join(SLOW, name), "wb").write(tts(sents[k], key))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(SLOW, name), "-af", f"atempo={TEMPO}", "-b:a", "192k", os.path.join(FAST, name)], check=True)
        for d in (SLOW, FAST):
            a, b = v.bounds(os.path.join(d, name))
            metas[d][k] = {"file": name, "text": sents[k], "speech_start": a, "speech_end": b}
        print(scene, k + 1, round(metas[FAST][k]["speech_end"] - metas[FAST][k]["speech_start"], 2), "s", sents[k])
    for d in (SLOW, FAST):
        json.dump(metas[d], open(os.path.join(d, scene + ".sentences.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    texts, key = v.texts(), v.api_key()
    jobs = {}
    for a in sys.argv[1:]:
        if a == "--say":
            for sc in v.ORDER:
                for k, s in enumerate(v.split(texts[sc])):
                    if any(w in s for w in v.SAY):
                        jobs.setdefault(sc, set()).add(k)
        elif ":" in a:
            sc, n = a.split(":")
            jobs.setdefault(sc, set()).add(int(n) - 1)
        else:
            jobs[a] = set(range(len(v.split(texts[a]))))
    for sc, ks in jobs.items():
        redo(sc, sorted(ks), texts, key)
