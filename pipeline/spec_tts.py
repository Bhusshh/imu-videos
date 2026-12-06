"""Print the narration text of a spec (beats' tts joined) -> paste into ElevenLabs."""
import sys, importlib.util
sp = importlib.util.spec_from_file_location("s", sys.argv[1]); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
print(" ".join(b["tts"] for b in m.SPEC["beats"]))
