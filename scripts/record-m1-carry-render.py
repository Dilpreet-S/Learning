"""Record exact bytes and original source for a locally rendered Manim scene."""
import pathlib, json, subprocess, hashlib
path=pathlib.Path("experiments/cp012-visuals/rendered/binary-carry.mp4")
source=pathlib.Path("experiments/cp012-visuals/binary_carry.py")
data=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration:stream=codec_name,width,height","-of","json",str(path)],text=True))
stream=data["streams"][0]
meta={"source_sha256":hashlib.sha256(source.read_bytes()).hexdigest(),"sha256":hashlib.sha256(path.read_bytes()).hexdigest(),"bytes":path.stat().st_size,"engine":"Manim Community 0.19.0","codec":stream["codec_name"],"width":stream["width"],"height":stream["height"],"duration":float(data["format"]["duration"])}
assert meta["codec"]=="h264" and meta["width"]==1280 and meta["height"]==720 and 3<meta["duration"]<30 and 0<meta["bytes"]<5*1024*1024
path.with_name("carry-manifest.json").write_text(json.dumps(meta,indent=2)+"\n")
print(meta)
