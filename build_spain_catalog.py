"""Reproduce the separate AESAN open-data extract from the original XLSX."""
import sys,json,math
from pathlib import Path
import openpyxl
src=Path(sys.argv[1] if len(sys.argv)>1 else 'downloads76/aesan.xlsx')
out=Path(__file__).with_name('foods-es.json')
def valid(x): return isinstance(x,(int,float)) and not isinstance(x,bool) and math.isfinite(x) and x>=0
rows=[]
for r in openpyxl.load_workbook(src,read_only=True,data_only=True).active.iter_rows(min_row=3,max_col=19,values_only=True):
    if not isinstance(r[7],str) or not r[7].strip() or not all(valid(r[i]) for i in [12,15,17,13]): continue
    ean=str(r[6] or '')
    if not ean.isdigit(): ean=''
    micro={}
    if valid(r[16]): micro['sugar']=r[16]
    if valid(r[14]): micro['saturated']=r[14]
    # EU label salt = sodium x 2.5. Preserve source salt too.
    if valid(r[18]): micro['na']=round(r[18]*400,6)
    rows.append([ean,r[7].strip(),r[12],r[15],r[17],r[13],micro,[], 'aesan',None,'label',str(r[8] or '').strip(),str(r[3] or '').strip(),r[18] if valid(r[18]) else None])
obj={'source':'es','count':len(rows),'year':2022,'rows':rows}
out.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
print(len(rows),out.stat().st_size)
