"""Export only archived reconstruction arrays, reference and clean scores for display.
Usage: python tools/export_portal_data.py /path/to/extracted/LumiBox-1.0.0-rc.5
Requires NumPy/SciPy. Does not modify the supplied software or run a solver.
"""
import csv,hashlib,json,sys
from pathlib import Path
import numpy as np
from scipy.io import loadmat
source=Path(sys.argv[1]).resolve()
out=Path(__file__).resolve().parents[1]/'docs/assets/portal-data'
out.mkdir(parents=True,exist_ok=True)
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
manifest={r['name']:r['sha256'] for r in csv.DictReader((source/'manifest.csv').open())}
for f in ('examples/Cascade2D.mat','examples/Cascade3D.mat','docs/cascade_clean.csv'):
    assert sha(source/f)==manifest[f],f
records=list(csv.DictReader((source/'docs/cascade_clean.csv').open()))
payload={'sourceVersion':'1.0.0-rc.5','sourceFiles':{f:manifest[f] for f in ('examples/Cascade2D.mat','examples/Cascade3D.mat','docs/cascade_clean.csv')},'pitchMm':0.25,'order':'MATLAB column-major, x fastest','encoding':'little-endian IEEE 754 float32, display only','cases':{},'scores':[]}
for d,shape in [(2,[55,47,1]),(3,[55,47,39])]:
    data=loadmat(source/f'examples/Cascade{d}D.mat',simplify_cells=True)
    rows=[r for r in records if int(r['dim'])==d]
    assert len(rows)==15
    assert data['X'].shape==(np.prod(shape),15)
    fields=[]
    for i,(name,units,x) in enumerate([('Reference (inverse-grid cell averages)','Pa',data['truth'])]+[(r['method'],r['units'],data['X'][:,int(r['id'])-1]) for r in rows]):
        original=np.asarray(x,dtype=np.float64).ravel(order='F')
        assert np.all(np.isfinite(original))
        encoded=original.astype('<f4')
        f=out/f'{d}d-{i:02}.bin';f.write_bytes(encoded.tobytes())
        diff=np.linalg.norm(original-encoded.astype('float64'))/max(np.linalg.norm(original),1e-100)
        assert diff<1e-6
        fields.append(dict(id=i,name=name,units=units,file=f.name,sha256=sha(f),min=float(encoded.min()),max=float(encoded.max()),peak=float(np.max(np.abs(encoded))),relativeL2DisplayError=float(diff)))
    payload['cases'][str(d)]={'shape':shape,'fields':fields}
    for r in rows:
        row={'dim':d,'id':int(r['id']),'method':r['method'],'units':r['units']}
        for key in ('pearson','heldRF','vesselFitNRMSE','positiveFitNRMSE','trainRF','pressureNRMSE'):
            value=float(r[key]);row[key]=value if np.isfinite(value) else None
        payload['scores'].append(row)
(out/'archive.json').write_text(json.dumps(payload,indent=2,allow_nan=False)+'\n')
print('Exported',sum(len(c['fields']) for c in payload['cases'].values()),'arrays,',len(payload['scores']),'score records')
print('Maximum display float32 conversion relative L2:',max(f['relativeL2DisplayError'] for c in payload['cases'].values() for f in c['fields']))
