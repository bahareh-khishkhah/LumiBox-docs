"""Check the exported data files against the manifest and original numerical CSV."""
from pathlib import Path
import json,hashlib,csv,math,struct
root=Path(__file__).resolve().parents[1]
a=root/'docs/assets/portal-data'
p=json.loads((a/'archive.json').read_text())
rows=list(csv.DictReader((root/'docs/assets/cascade_clean.csv').open()))
assert len(rows)==len(p['scores'])==30
assert hashlib.sha256((root/'docs/assets/cascade_clean.csv').read_bytes()).hexdigest()==p['sourceFiles']['docs/cascade_clean.csv']
for r,q in zip(rows,p['scores']):
    assert (int(r['dim']),int(r['id']),r['method'],r['units'])==(q['dim'],q['id'],q['method'],q['units'])
    for k in ('pearson','heldRF','vesselFitNRMSE','positiveFitNRMSE','trainRF','pressureNRMSE'):
        v=float(r[k]);assert q[k]==(v if math.isfinite(v) else None)
for dim,c in p['cases'].items():
    assert len(c['fields'])==16
    assert c['shape']==([55,47,1] if dim=='2' else [55,47,39])
    for f in c['fields']:
        b=(a/f['file']).read_bytes()
        assert len(b)==4*math.prod(c['shape'])
        assert hashlib.sha256(b).hexdigest()==f['sha256']
        v=[x[0] for x in struct.iter_unpack('<f',b)]
        assert all(math.isfinite(x) for x in v)
        assert (min(v),max(v),max(abs(x) for x in v))==(f['min'],f['max'],f['peak'])
        assert f['relativeL2DisplayError']<1e-6
print('PASS: 32 display arrays, hashes/shape/finite/peak checks; 30 original score rows match exactly.')
