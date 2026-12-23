"""Generate read-only catalog extracts from official downloads, preserving source and missing values.
Run: python build_food_catalogs.py (inputs in downloads75; see README).
"""
import json,zipfile,csv,io,math,re,collections,pathlib
from openpyxl import load_workbook
OUT=pathlib.Path(__file__).resolve().parent; IN=pathlib.Path('downloads75')
# Same units used by the app: g, mg, µg. Never interpret trace, empty or N as zero.
US={1079:'fiber',2000:'sugar',1258:'saturated',1093:'na',1092:'potassium',1087:'ca',1090:'mg',1091:'phos',1089:'iron',1095:'zinc',1098:'copper',1101:'mn',1103:'se',1100:'iodine',1106:'a',1162:'c',1114:'d',1109:'e',1185:'vk',1165:'b1',1166:'b2',1167:'b3',1170:'b5',1175:'b6',1177:'b9',1178:'b12',1180:'choline'}
CA={291:'fiber',269:'sugar',606:'saturated',307:'na',306:'potassium',301:'ca',304:'mg',305:'phos',303:'iron',309:'zinc',312:'copper',315:'mn',317:'se',320:'a',401:'c',328:'d',323:'e',430:'vk',404:'b1',405:'b2',406:'b3',410:'b5',415:'b6',417:'b9',418:'b12'}
UK={'AOACFIB':'fiber','TOTSUG':'sugar','SATFOD':'saturated','NA':'na','K':'potassium','CA':'ca','MG':'mg','P':'phos','FE':'iron','ZN':'zinc','CU':'copper','MN':'mn','SE':'se','I':'iodine','VITC':'c','VITD':'d','VITK1':'vk','THIA':'b1','RIBO':'b2','NIAC':'b3','PANTO':'b5','VITB6':'b6','FOLT':'b9','VITB12':'b12','BIOT':'biotin'}
# Do not combine retinol equivalents (CoFID) with RAE; leave absent.
def val(n):
 try:
  if n is None or isinstance(n,bool):return None
  x=float(n);return x if math.isfinite(x) and x>=0 else None
 except (ValueError,TypeError):return None
def micros(vals,mapping):
 return {v:round(vals[k],6) for k,v in mapping.items() if vals.get(k) is not None}
def portions(p):
 seen=set();out=[]
 for name,w in p:
  w=val(w);name=str(name or '').strip()
  if not w or w>5000 or not name or len(name)>100 or re.search('undetermined|quantity not specified|not specified|quantity unknown|unknown|racc|not further specified',name,re.I):continue
  if (name,w) in seen:continue
  seen.add((name,w));out.append([name,round(w,2)])
 return out[:8]
def row(id,name,k,c,p,f,mi,ps,basis,total=None,unit='g'):
 if not name or any(x is None for x in (k,c,p,f)) or k>1000 or max(c,p,f)>110:return None
 return [str(id),name,k,round(c,4),p,f,mi,ps,basis,total,unit]
def net(total,fibre):
 # Difference estimate only when both values are present; permit tiny negative rounding error.
 if total is None or fibre is None or total-fibre<-.5:return None
 return max(0,total-fibre)
def dump(src,rows):
 rows=[x for x in rows if x]
 obj={'source':src,'count':len(rows),'rows':rows}
 p=OUT/f'foods-{src}.json';p.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'),allow_nan=False))
 print(src,len(rows),p.stat().st_size)
for src in ['foundation','sr','fndds']:
 with zipfile.ZipFile(IN/f'{src}.zip') as z: arr=next(iter(json.loads(z.read(z.namelist()[0])).values()))
 out=[]
 for x in arr:
  vs={}
  for n in x['foodNutrients']:
   id=n.get('nutrient',{}).get('id');a=val(n.get('amount'))
   if id and a is not None:vs.setdefault(id,a)
  # Energy field is kcal, not kJ. Foundation new Atwater IDs are kcal.
  k=next((vs[i] for i in [1008,2048,2047] if i in vs),None)
  # use total carbohydrate including fibre, available estimate only if fibre reported
  tot=vs.get(1005);c=net(tot,vs.get(1079))
  m=micros(vs,US)
  if 'sugar' not in m and 1063 in vs:m['sugar']=vs[1063]
  ps=[]
  for p in x.get('foodPortions',[]):
   if p.get('portionDescription'): desc=p['portionDescription']
   else:
    amount=p.get('amount',p.get('value',1));unit=p.get('measureUnit',{}).get('name','');mod=p.get('modifier','')
    desc=' '.join(str(v) for v in [amount,unit if unit!='undetermined' else '',mod] if v not in ('',None))
   ps.append((desc,p.get('gramWeight')))
  out.append(row(x['fdcId'],x['description'],k,c,vs.get(1003),vs.get(1004),m,portions(ps),'net',tot))
 dump(src,out)
# CoFID: source food code join (not row-position assumption); convert CHO monosaccharide
# equivalents by 1.05 default per CoFID user guide; keep original amount and note.
w=load_workbook(IN/'cofid.xlsx',read_only=True,data_only=True)
records={}
for sheet in ['1.3 Proximates','1.4 Inorganics','1.5 Vitamins']:
 it=w[sheet].values;next(it);codes=next(it);next(it)
 for r in it:
  if not r[0] or not isinstance(r[1],str):continue
  key=(str(r[0]),r[1]); rec=records.setdefault(key,{'name':r[1],'group':r[3],'v':{}})
  if rec['name']!=r[1]:raise ValueError('Mismatch: '+str(key))
  rec['v'].update({c:val(v) for c,v in zip(codes,r) if c and val(v) is not None})
out=[]
for k,r in records.items():
 v=r['v'];c=v.get('CHO')
 # Alcohol group Q per 100 ml, all other entries per 100 g.
 out.append(row(k[0],r['name'],v.get('KCALS'),c/1.05 if c is not None else None,v.get('PROT'),v.get('FAT'),micros(v,UK),[],'cofid',c,'ml' if str(r['group']).startswith('Q') else 'g'))
dump('cofid',out)
# Health Canada CNF 2026: only user-defined gram-weight portions, not refuse/yield.
z=zipfile.ZipFile(IN/'cnf.zip')
def csvrows(f):
 return csv.DictReader(io.TextIOWrapper(z.open(f),encoding='utf-8-sig'))
vs=collections.defaultdict(dict)
for n in csvrows('Nutrient_Amount.csv'):
 a=val(n['Nutrient_Amount'])
 if a is not None:vs[n['Food_Code']][int(n['Nutrient_Code'])]=a
names={n['Measure_Code']:n['Measure_Description_and_Unit_EN'] for n in csvrows('Measure_Name.csv')}
ps=collections.defaultdict(list)
for n in csvrows('Measure_Weight_Conversion.csv'):
 if n['Measure_Type_Code']=='6':ps[n['Food_Code']].append((names.get(n['Measure_Code']),n['Measure_Weight_Conversion']))
out=[]
for n in csvrows('Food_Name.csv'):
 id=n['Food_Code'];v=vs[id];tot=v.get(205)
 out.append(row(id,n['Food_Description_EN'],v.get(208),net(tot,v.get(291)),v.get(203),v.get(204),micros(v,CA),portions(ps[id]),'net',tot))
dump('cnf',out)
