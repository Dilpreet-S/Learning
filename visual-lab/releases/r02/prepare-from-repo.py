from pathlib import Path
import shutil, hashlib, subprocess, sys
root=Path(__file__).resolve().parent
repo=root.parents[2]
source=root.parent/'r01'/'index.html'
if hashlib.sha256(source.read_bytes()).hexdigest()!='2861b79feb1c9ac8a66c5a77c3a40349156219d94fda58c0e6c8cc8dc9fcd4cd':
    raise RuntimeError('R01 baseline changed')
shutil.copyfile(source, root/'r01-baseline.html')
runtime=root/'runtime'; runtime.mkdir(exist_ok=True)
for name in ['pyodide-lock.json','pyodide.asm.js','pyodide.asm.wasm','pyodide.js','python_stdlib.zip']:
    shutil.copyfile(repo/'experiments/offline-python/runtime'/name, runtime/name)
for name,expected in [('runtime-notices.txt','27ba917df485705a18078c36f4fccd15f8b4bd809b86b4e15b293c7234f2acdf'),('runtime-source-recipe.zip','ff0928badd4d2d7039d5802300361dc8921a273d4f10a788b13b0e9736d0d716')]:
    p=repo/'experiments/cp012-visuals/runtime-provenance'/name
    if hashlib.sha256(p.read_bytes()).hexdigest()!=expected: raise RuntimeError('Provenance mismatch '+name)
    shutil.copyfile(p,root/name)
subprocess.run([sys.executable,str(root/'build.py'),'--portable'],check=True)
print('Open',root.parent/'visual-learning-lab-r02-portable.html')
