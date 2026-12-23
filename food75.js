/* NutritionPeaks 7.5: separate, read-only catalogs, bilingual search and nutrients. */
const NPFood=(()=>{
const sources={
 foundation:{name:'USDA Foundation',version:'2026-10',url:'https://fdc.nal.usda.gov/download-datasets/',license:'CC0 1.0'},
 sr:{name:'USDA SR Legacy',version:'2018-04',url:'https://fdc.nal.usda.gov/download-datasets/',license:'CC0 1.0'},
 fndds:{name:'USDA FNDDS (platos)',version:'2021–2023',url:'https://fdc.nal.usda.gov/download-datasets/',license:'CC0 1.0'},
 cofid:{name:'CoFID · Reino Unido',version:'2021',url:'https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid',license:'© Crown copyright 2021 · OGL v3'},
 cnf:{name:'Canadian Nutrient File',version:'2026',url:'https://open.canada.ca/data/en/dataset/1b6139bd-ed7e-4043-bc28-ff00e10f3109',license:'Health Canada · Open Government Licence – Canada'},
 es:{name:'AESAN · Productos de España',version:'etiquetado 2022',url:'https://www.aesan.gob.es/datos-abiertos/alimentos-y-bebidas',license:'Datos abiertos AESAN · aviso legal; origen y fecha conservados'},
 off:{name:'Open Food Facts',version:'consulta en línea',url:'https://world.openfoodfacts.org/',license:'ODbL'},
 local:{name:'Catálogo básico',version:'aproximado',url:'',license:''}};
const nutrients={
 fiber:['Fibra','g'],sugar:['Azúcares','g'],saturated:['Grasas saturadas','g'],
 na:['Sodio','mg'],potassium:['Potasio','mg'],ca:['Calcio','mg'],mg:['Magnesio','mg'],phos:['Fósforo','mg'],iron:['Hierro','mg'],zinc:['Zinc','mg'],copper:['Cobre','mg'],mn:['Manganeso','mg'],se:['Selenio','µg'],iodine:['Yodo','µg'],
 a:['Vitamina A (RAE)','µg'],c:['Vitamina C','mg'],d:['Vitamina D','µg'],e:['Vitamina E (alfa-tocoferol)','mg'],vk:['Vitamina K1','µg'],b1:['Vitamina B1','mg'],b2:['Vitamina B2','mg'],b3:['Vitamina B3','mg'],b5:['Vitamina B5','mg'],b6:['Vitamina B6','mg'],b9:['Folato total (B9)','µg'],b12:['Vitamina B12','µg'],biotin:['Biotina','µg'],choline:['Colina','mg']};
const normalize=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const num=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
const clean=(o={})=>Object.fromEntries(Object.keys(nutrients).filter(k=>num(o?.[k])).map(k=>[k,o[k]]));
const fmt=x=>Number(x.toPrecision(4)).toLocaleString('es-ES',{maximumFractionDigits:6});
// Spanish synonyms indexed against full English descriptions; original preparation stays visible.
const lexText=`aguacate=avocado
albaricoque=apricot
alcachofa=artichoke
almeja=clam
almendra=almond
alubia=bean
alubias=beans
anacardo=cashew
anchoa=anchovy
arandano=blueberry
arandanos=blueberries
arroz=rice
atun=tuna
avena=oats|oatmeal|oat
azucar=sugar
bacalao=cod
batata=sweet potato
batido=smoothie|milkshake|shake
berenjena=eggplant|aubergine
berro=watercress
boniato=sweet potato
brocoli=broccoli
cacahuete=peanut
cafe=coffee
calabacin=zucchini|courgette
calabaza=pumpkin|squash
calamar=squid|calamari
canela=cinnamon
carne=meat
cebada=barley
cebolla=onion
cerdo=pork
cereza=cherry|cherries
cereal=cereal
cerveza=beer
champiñon=mushroom
champinon=mushroom
champiñones=mushrooms
chia=chia
chocolate=chocolate
ciruela=plum|prune
col=cabbage
coliflor=cauliflower
conejo=rabbit
conserva=canned|tinned
crema=cream|puree
datil=date
datiles=dates
dietetico=diet
edamame=edamame
esparrago=asparagus
esparragos=asparagus
espinaca=spinach
espinacas=spinach
fideos=noodles
frambuesa=raspberry
fresa=strawberry|strawberries
fresas=strawberries
fruta=fruit
galleta=cookie|biscuit
galletas=cookies|biscuits
gamba=shrimp|prawn
gambas=shrimp|prawns
garbanzo=chickpea|garbanzo
garbanzos=chickpeas|garbanzo
girasol=sunflower
granada=pomegranate
guisante=pea
guisantes=peas
harina=flour
helado=ice cream
huevo=egg
huevos=eggs
jamon=ham
jengibre=ginger
judia=bean
judias=beans
kiwi=kiwi|kiwifruit
leche=milk
lechuga=lettuce
lenteja=lentil
lentejas=lentils
limon=lemon
lima=lime
lino=flaxseed
maiz=corn|maize
mandarina=tangerine|mandarin
mantequilla=butter
manzana=apple
manzanas=apples
melocoton=peach
melon=melon|cantaloupe
merluza=hake
miel=honey
mijo=millet
mora=blackberry
naranja=orange
nata=cream
nectarina=nectarine
nuez=walnut
nueces=walnuts
ostras=oyster
pan=bread
panceta=bacon
pasta=pasta|noodles
patata=potato
patatas=potatoes
pavo=turkey
pepino=cucumber
pera=pear
pescado=fish
pimiento=pepper
pina=pineapple
pistacho=pistachio
platano=banana|plantain
platanos=bananas|plantains
banana=banana
pollo=chicken
puerro=leek
pulpo=octopus
queso=cheese
quinoa=quinoa
remolacha=beetroot|beet
salmon=salmon
sandia=watermelon
sardina=sardine
sardinas=sardines
semilla=seed
semillas=seeds
sesamo=sesame
soja=soy|soya
sopa=soup
sorbete=sorbet
ternera=beef|veal
tofu=tofu
tomate=tomato
tomates=tomatoes
trigo=wheat
trucha=trout
uva=grape
uvas=grapes
vainilla=vanilla
verdura=vegetable
verduras=vegetables
griego=greek
yogur=yogurt|yoghurt
yogures=yogurts|yoghurts
zanahoria=carrot
zumo=juice
aceite=oil
oliva=olive
agua=water
integral=whole wheat|wholemeal|whole grain|brown
cocido=cooked|boiled
cocida=cooked|boiled
cocidos=cooked|boiled
cocidas=cooked|boiled
crudo=raw|uncooked
cruda=raw|uncooked
crudos=raw|uncooked
crudas=raw|uncooked
seco=dry|dried|uncooked
seca=dry|dried|uncooked
deshidratado=dried
frito=fried
frita=fried
fritos=fried
fritas=fried
asado=roasted|baked
asada=roasted|baked
hervido=boiled
hervida=boiled
plancha=grilled
horno=baked|roasted
natural=plain
blanco=white
blanca=white
negro=black|dark
rojo=red
roja=red
verde=green
entera=whole
entero=whole
desnatada=skim|skimmed|nonfat
semidesnatada=semi skimmed|reduced fat|2 percent|2 milkfat
fresco=fresh
fresca=fresh
congelado=frozen
congelada=frozen
sin=without|no
sal=salt
salsa=sauce
pechuga=breast
clara=white
claras=whites
tostada=toast
tostado=toasted
tortilla=omelet|omelette
tortitas=pancakes
paella=paella
ensalada=salad
pizza=pizza
hamburguesa=hamburger|burger
bocadillo=sandwich
sandwich=sandwich
croquetas=croquettes
guiso=stew
estofado=stew
gazpacho=gazpacho
salmorejo=salmorejo
lasana=lasagna|lasagne
espaguetis=spaghetti
carbonara=carbonara
boloñesa=bolognese
bolonesa=bolognese
macarrones=macaroni
tarta=cake|pie
pastel=cake|pie
churros=churros
cuscus=couscous
pasas=raisins
pudin=pudding
proteico=protein
gel=gel
barrita=bar|bars
bebida=drink|beverage
isotonica=sports
deportiva=sports
muesli=muesli
granola=granola
tortitas=pancakes
hummus=hummus
gofres=waffles
sushi=sushi
salteado=stir fried|sauteed
cacahuetes=peanuts
mediano=medium
pequeno=small
grande=large`;
const lex=Object.fromEntries(lexText.split('\n').map(l=>{let [k,v]=l.split('=');return [normalize(k),v.split('|').map(normalize)]}));
const exact=Object.fromEntries(Object.entries({
 'Rice, white, long-grain, regular, unenriched, cooked without salt':'Arroz blanco de grano largo cocido sin sal','Rice, white, long-grain, regular, raw, unenriched':'Arroz blanco de grano largo seco','Rice, cooked, NFS':'Arroz cocido (tipo sin especificar)','Rice, white, cooked, no added fat':'Arroz blanco cocido sin grasa añadida','Paella, NFS':'Paella (tipo sin especificar)','Paella with seafood':'Paella de marisco','Oats (Includes foods for USDA\'s Food Distribution Program)':'Avena en seco','Oatmeal, regular or quick, made with water, no added fat':'Gachas de avena con agua sin grasa añadida','Milk, whole':'Leche entera','Milk, whole, pasteurised, average':'Leche entera pasteurizada','Milk, semi-skimmed, pasteurised, average':'Leche semidesnatada pasteurizada','Egg omelet or scrambled egg, no added fat':'Tortilla de huevo o revuelto sin grasa añadida','Egg omelet or scrambled egg, made with oil':'Tortilla de huevo o revuelto con aceite','Omelette, Spanish, homemade':'Tortilla española casera','Chicken, breast, grilled without skin, meat only':'Pechuga de pollo a la plancha sin piel','Yogurt, Greek, plain, nonfat (Includes foods for USDA\'s Food Distribution Program)':'Yogur griego natural desnatado','Yogurt, Greek, plain, lowfat':'Yogur griego natural bajo en grasa','Pizza, cheese and tomato, retail':'Pizza de queso y tomate comercial','Pizza, cheese topping, regular crust, frozen, cooked':'Pizza de queso congelada, cocinada','Bananas, raw':'Plátano crudo','Banana, raw':'Plátano crudo','Apples, raw, with skin':'Manzana cruda con piel','Apple, raw, with skin':'Manzana cruda con piel','Apples, raw, without skin':'Manzana cruda sin piel','Avocados, raw, all commercial varieties':'Aguacate crudo','Avocado, raw':'Aguacate crudo','Rice, white, long-grain, regular, cooked':'Arroz blanco de grano largo cocido','Rice, white, cooked':'Arroz blanco cocido','Rice, brown, long-grain, cooked':'Arroz integral de grano largo cocido','Oats':'Avena','Oats, regular and quick, not fortified, dry':'Avena seca sin fortificar','Lentils, mature seeds, cooked, boiled, without salt':'Lentejas cocidas sin sal','Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt':'Garbanzos cocidos sin sal','Egg, whole, raw, fresh':'Huevo entero crudo','Egg, whole, cooked, hard-boiled':'Huevo cocido','Egg, white, raw, fresh':'Clara de huevo cruda','Oil, olive, salad or cooking':'Aceite de oliva','Oil, olive':'Aceite de oliva','Pasta, cooked, unenriched, without added salt':'Pasta cocida sin sal','Potatoes, boiled, cooked in skin, flesh, without salt':'Patata cocida sin sal','Broccoli, cooked, boiled, drained, without salt':'Brócoli cocido sin sal','Milk, whole, 3.25% milkfat, with added vitamin D':'Leche entera con vitamina D','Yogurt, plain, whole milk':'Yogur natural de leche entera','Yogurt, Greek, plain, nonfat':'Yogur griego natural desnatado','Yogurt, Greek, plain, whole milk':'Yogur griego natural entero','Almonds':'Almendras','Nuts, almonds':'Almendras','Nuts, walnuts, english':'Nueces','Honey':'Miel','Quinoa, cooked':'Quinoa cocida','Couscous, cooked':'Cuscús cocido','Hummus, commercial':'Hummus comercial','Hummus, prepared':'Hummus preparado','Tomatoes, red, ripe, raw, year round average':'Tomate rojo crudo','Carrots, raw':'Zanahoria cruda','Spinach, raw':'Espinaca cruda','Strawberries, raw':'Fresas crudas','Oranges, raw, all commercial varieties':'Naranja cruda','Pears, raw':'Pera cruda','Blueberries, raw':'Arándanos crudos','Watermelon, raw':'Sandía cruda','Mangoes, raw':'Mango crudo','Pineapple, raw, all varieties':'Piña cruda','Cucumber, with peel, raw':'Pepino crudo con piel','Peppers, sweet, red, raw':'Pimiento rojo crudo','Onions, raw':'Cebolla cruda','Sweet potato, cooked, baked in skin, flesh, without salt':'Boniato asado sin sal','Edamame, frozen, prepared':'Edamame preparado','Tofu, raw, firm, prepared with calcium sulfate':'Tofu firme con calcio','Fish, salmon, Atlantic, farmed, raw':'Salmón atlántico de acuicultura crudo','Chicken, broilers or fryers, breast, meat only, cooked, roasted':'Pechuga de pollo asada','Bread, whole-wheat, commercially prepared':'Pan integral comercial','Bread, white, commercially prepared':'Pan blanco comercial','Chocolate, dark, 70-85% cacao solids':'Chocolate negro 70–85% cacao','Raisins, seedless':'Pasas sin semillas','Dates, medjool':'Dátiles medjool','Seeds, chia seeds, dried':'Semillas de chía secas','Sugar, granulated':'Azúcar granulado','Water, tap, drinking':'Agua potable','Paella':'Paella','Omelet':'Tortilla francesa','Omelette':'Tortilla francesa','Pizza, cheese':'Pizza de queso','Gazpacho':'Gazpacho','Guacamole':'Guacamole','Sushi':'Sushi'
}).map(([k,v])=>[normalize(k),v]));
const termMatch=(hay,t)=>(' '+hay+' ').includes(' '+t+' ')||hay.split(' ').some(x=>t.length>=3&&!t.includes(' ')&&(x===t+'s'||x===t+'es'||t===x+'s'||t===x+'es'||(x.endsWith('ies')&&t===x.slice(0,-3)+'y')));
function queryTokens(q){return normalize(q).split(' ').filter(t=>t&&!['de','del','la','el','los','las','un','una','al','con','y','a','en'].includes(t))}
function score(record,q){
 const tokens=queryTokens(q);if(!tokens.length)return 0;
 let hay=record.search; let direct=normalize(q);
 if(direct===record.displayNorm)return 1000;
 if(direct===record.originalNorm)return 950;
 if(!tokens.every(t=>[t,...(lex[t]||[])].some(a=>termMatch(hay,a))))return -1;
 let literal=tokens.filter(t=>termMatch(hay,t)).length;
 const priority={foundation:20,sr:14,cofid:11,cnf:10,fndds:7};
 const first=tokens[0],primary=(lex[first]||[first]).some(t=>record.originalNorm===t||record.originalNorm.startsWith(t+' ')||record.originalNorm.startsWith(t+'s '));
 let penalty=/^(mcdonald|burger king|pizza hut|wendy|taco bell|kfc|subway|domino)/.test(record.originalNorm)?45:0;
 if(first==='arroz'&&/noodle|cake|cracker|pudding/.test(record.originalNorm))penalty+=45;
 if(first==='tortilla'&&!/omelet/.test(record.originalNorm))penalty+=90;
 if(first==='pollo'&&/skin|salad|sandwich/.test(record.originalNorm)&&!/without skin/.test(record.originalNorm))penalty+=30;
 if(first==='leche'&& !/^milk/.test(record.originalNorm))penalty+=50;
 if(tokens.includes('cocido')||tokens.includes('cocida')||tokens.includes('cocidas')||tokens.includes('cocidos')){if(/raw|uncooked|unprepared/.test(record.originalNorm))penalty+=100}
 return 100+literal*10+(priority[record.source]||0)+(record.name!==record.original?30:0)+(primary?45:0)+(record.originalNorm.startsWith(direct)?25:0)-Math.min(record.original.length/8,19)-Math.min(penalty,99);
}
function rowToRecord(source,r){
 if(!Array.isArray(r)||r.length<11||!r.slice(2,6).every(num)||typeof r[1]!=='string'||!sources[source])return null;
 const [id,original,k,c,p,f,micros,portions,basis,total,unit,brand='',subcategory='',salt=null]=r;
 if(source==='es'){
  const name=original===original.toUpperCase()?original.charAt(0)+original.slice(1).toLowerCase():original;
  const brandNorm=normalize(brand), aliases=brandNorm==='hacendado'?' mercadona':/^(milbona|crownfield|deluxe|lupilu|chef select|solevita|alesto|pikok)$/.test(brandNorm)?' lidl':brandNorm==='auchan'?' alcampo':'';
  return {source,id,original,name,k,c,p,f,micros:clean(micros),portions:[],basis,total,unit:'label',brand,subcategory,salt,originalNorm:normalize(original),displayNorm:normalize(name),search:normalize(original+' '+brand+' '+subcategory)+aliases}
 }
 const originalNorm=normalize(original),name=exact[originalNorm]||original;
 return {source,id,original,name,k,c,p,f,micros:clean(micros),portions:Array.isArray(portions)?portions.filter(v=>Array.isArray(v)&&typeof v[0]==='string'&&num(v[1])&&v[1]>0):[],basis,total,unit:unit==='ml'?'ml':'g',originalNorm,displayNorm:normalize(name),search:originalNorm+' '+normalize(name)};
}
function matchSpain(records,q,limit=20){
 const tokens=queryTokens(q),direct=normalize(q);
 if(!tokens.length)return records.slice(0,limit);
 const scored=[];
 for(const r of records){
  if(!tokens.every(t=>r.search.includes(t)))continue;
  const n=r.displayNorm, b=normalize(r.brand),exact=n===direct||b===direct;
  const rank=(exact?1000:0)+(n.startsWith(direct)?170:0)+(n.includes(direct)?90:0)+(b===direct?100:0)+tokens.filter(t=>(' '+n+' ').includes(' '+t+' ')).length*25-tokens.filter(t=>!n.includes(t)&&!b.includes(t)).length*10-Math.min(n.length/6,30);
  scored.push([r,rank])
 }
 return scored.sort((a,b)=>b[1]-a[1]).slice(0,limit).map(a=>a[0])
}
function match(records,q,source='all',limit=24,english=''){
 if(source==='es')return matchSpain(records.filter(r=>r.source==='es'),q,limit);
 // inexpensive shortlist before the more expensive bilingual ranker.
 const possible=term=>{let ts=queryTokens(term);return r=>ts.every(t=>[t,...(lex[t]||[])].some(a=>r.search.includes(a)|| (a.endsWith('s')&&r.search.includes(a.slice(0,-1)))||(a.endsWith('ies')&&r.search.includes(a.slice(0,-3)+'y'))))};
 const a=possible(q),b=english?possible(english):()=>false;
 return records.filter(r=>r.source!=='es'&&(a(r)||b(r))).filter(r=>source==='all'||r.source===source).map(r=>[r,Math.max(score(r,q),english?score(r,english):-1)]).filter(x=>x[1]>=0).sort((a,b)=>b[1]-a[1]||a[0].original.length-b[0].original.length).slice(0,limit).map(x=>x[0])
}
function array(r){return [r.name,r.k,r.c,r.p,r.f,null,r]}
function officialURL(r){
 if(['foundation','sr','fndds'].includes(r.source))return 'https://fdc.nal.usda.gov/food-details/'+encodeURIComponent(r.id)+'/nutrients';
 if(r.source==='off'&&/^\d{8,14}$/.test(r.id))return 'https://world.openfoodfacts.org/product/'+r.id;
 return sources[r.source]?.url||'';
}
function portionLabel(s){return String(s).replace(/\b(cups?|tablespoons?|teaspoons?|slices?|pieces?|medium|large|small|servings?|ounces?|tbsp|tsp|oz)\b/gi,w=>({cup:'taza',cups:'tazas',tablespoon:'cucharada',tablespoons:'cucharadas',tbsp:'cucharada',teaspoon:'cucharadita',teaspoons:'cucharaditas',tsp:'cucharadita',slice:'rebanada',slices:'rebanadas',piece:'pieza',pieces:'piezas',medium:'mediana',large:'grande',small:'pequeña',serving:'ración',servings:'raciones',ounce:'onza',ounces:'onzas',oz:'oz'})[w.toLowerCase()]||w)}
// OFF _100g values for vitamins/minerals are normalized in grams, not the label's chosen unit.
// Only map comparable fields; vitamin A and K forms, folate variants are not assumed.
const offMap={fiber:['fiber',1],sugar:['sugars',1],saturated:['saturated-fat',1],na:['sodium',1000],potassium:['potassium',1000],ca:['calcium',1000],mg:['magnesium',1000],phos:['phosphorus',1000],iron:['iron',1000],zinc:['zinc',1000],copper:['copper',1000],mn:['manganese',1000],se:['selenium',1e6],iodine:['iodine',1e6],c:['vitamin-c',1000],d:['vitamin-d',1e6],b1:['vitamin-b1',1000],b2:['vitamin-b2',1000],b3:['vitamin-pp',1000],b5:['pantothenic-acid',1000],b6:['vitamin-b6',1000],b12:['vitamin-b12',1e6],biotin:['biotin',1e6]};
function safeImage(u){
 try{let x=new URL(u);return x.protocol==='https:'&&x.hostname==='images.openfoodfacts.org'?x.href:''}catch{return ''}
}
function offProduct(p){
 if(!p||!p.nutriments)return null;
 const n=p.nutriments,name=p.product_name_es||p.product_name;
 if(!name)return null;
 const vals=['energy-kcal','carbohydrates','proteins','fat'].map(k=>n[k+'_100g']);
 if(!vals.every(num))return null;
 const micros={};
 for(const [k,[field,mul]] of Object.entries(offMap)){let v=n[field+'_100g'];if(num(v))micros[k]=v*mul}
 const basis=p.nutrition_data_per==='100ml'?'ml':'label'; // label may be g or ml; require confirmation.
 return {source:'off',id:String(p.code||''),original:name+(p.brands?' · '+p.brands:''),name:name+(p.brands?' · '+p.brands:''),k:vals[0],c:vals[1],p:vals[2],f:vals[3],micros,portions:[],basis:'off',total:null,unit:basis==='ml'?'ml':'label',brand:String(p.brands||''),image:safeImage(p.image_front_small_url||p.image_small_url)};
}
function dayMicros(entries){
 const sums={};
 for(const k of Object.keys(nutrients)){let value=0,known=0;for(const e of entries){let n=e.micros?.[k];if(num(n)&&num(e.qty)&&e.qty>0){known++;value+=e.qty*n/100}}sums[k]={value,known,count:entries.length}}
 return sums;
}
return {sources,nutrients,num,clean,normalize,score,rowToRecord,match,matchSpain,safeImage,array,officialURL,portionLabel,offProduct,dayMicros,fmt};
})();
if(typeof module!=='undefined')module.exports=NPFood;
