// Clasificación transversal de Venezuela Auténtica; independiente del nodo y del ancla.
export const segments = [
 {value:'Café de origen y cultura cafetera',icon:'☕'},
 {value:'Bakery artesanal local',icon:'🥐'},
 {value:'Charcutería artesanal',icon:'🥓'},
 {value:'Cacao de origen y sus transformaciones',icon:'🌱'},
 {value:'Agricultura e identidad productiva',icon:'🍓'},
 {value:'Cervecería y bebidas artesanales',icon:'🍺'},
 {value:'Cocina tradicional del territorio',icon:'🍲'},
 {value:'Naturaleza y patrimonio gastronómico',icon:'⛰️'},
 {value:'Conservas y productos de origen',icon:'🍯'},
] as const;
export type Segment = typeof segments[number]['value'];
export const segmentOptions=segments.map(s=>({...s,label:s.value}));
export function normalizeSegment(value:string):Segment|undefined {
 const exact=segments.find(s=>s.value===value);
 if(exact)return exact.value;
 const legacy:Record<string,Segment>={
  'café y postres':segments[0].value,'comida típica':segments[6].value,
  'cerveza artesanal':segments[5].value,'paseos cortos':segments[7].value,
  'familiar':segments[4].value,'alemana':segments[6].value,
 };
 return legacy[value];
}
