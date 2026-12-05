"""Give the narration room to breathe: insert a short silence after each sentence.

Input  assets/vo/raw/<scene>.mp3 + .json (from vo_generate.py, moved into raw/)
Output assets/vo/<scene>.mp3 and assets/vo/<scene>.sent.json (sentence start/end in the paced file)
"""
import json, os, subprocess, sys, wave, array

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VO = os.path.join(ROOT, "assets", "vo")
RAW = os.path.join(VO, "raw")
ORDER = ["s1", "s2", "s3", "s4", "s5", "s6a", "s6b", "s7", "s8", "s9", "s10"]
PAUSE = {".": 0.45, "?": 0.55, ":": 0.2}
SR = 44100


def pace(scene):
    d = json.load(open(os.path.join(RAW, scene + ".json"), encoding="utf-8"))
    a = d["alignment"]
    ch, st, en = a["characters"], a["character_start_times_seconds"], a["character_end_times_seconds"]
    wav = os.path.join(RAW, scene + ".wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(RAW, scene + ".mp3"), "-ac", "1", "-ar", str(SR), wav], check=True)
    w = wave.open(wav, "rb")
    pcm = array.array("h", w.readframes(w.getnframes()))
    w.close()
    # cut points: midway between a sentence mark and the next spoken character
    cuts = []
    for i, c in enumerate(ch):
        if c in PAUSE and i + 1 < len(ch):
            j = i + 1
            while j < len(ch) and ch[j] in ' "”':
                j += 1
            if j < len(ch):
                cuts.append(((en[i] + st[j]) / 2, PAUSE[c], i))
    out, prev, shift = array.array("h"), 0, 0.0
    sentences, s0 = [], st[0]
    for t, p, i in cuts:
        k = int(t * SR)
        out.extend(pcm[prev:k]); out.extend(array.array("h", [0] * int(p * SR)))
        sentences.append({"start": round(s0 + shift, 3), "end": round(en[i] + shift, 3), "text": "".join(ch[: i + 1]).split(".")[-1]})
        shift += p; prev = k; s0 = t
    out.extend(pcm[prev:])
    sentences.append({"start": round(s0 + shift, 3), "end": round(en[-1] + shift, 3)})
    # sentence texts, rebuilt from the character list
    text, marks = "".join(ch), [i for _, _, i in cuts] + [len(ch) - 1]
    a0 = 0
    for s, m in zip(sentences, marks):
        s["text"] = text[a0 : m + 1].strip(); a0 = m + 1
    tmp = os.path.join(RAW, scene + ".paced.wav")
    w = wave.open(tmp, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes()); w.close()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", "apad=pad_dur=0.25", "-b:a", "160k", os.path.join(VO, scene + ".mp3")], check=True)
    os.remove(tmp); os.remove(wav)
    json.dump({"duration": round(len(out) / SR + 0.25, 3), "sentences": sentences}, open(os.path.join(VO, scene + ".sent.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(scene, round(len(out) / SR, 2), "s,", len(sentences), "kalimat")


if __name__ == "__main__":
    for sc in (ORDER if sys.argv[1:] in ([], ["all"]) else sys.argv[1:]):
        pace(sc)
