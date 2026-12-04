import type { RoutePreset } from '@/lib/types';
import { experiences } from './experiences';
// Catálogo de hipótesis del nodo demostrativo; no itinerarios operativos ni alianzas.
function route(id:string,slug:string,title:string,description:string,experienceSlugs:string[]):RoutePreset{
 return {id,slug,title,description,experienceSlugs,imageUrl:experiences.find(e=>e.slug===experienceSlugs[0])!.imageUrl};
}
export const routes:RoutePreset[]=[
 route('r-charcuteria','oficio-charcuteria','Charcutería artesanal · Tradición alemana','Identidad, oficio, degustación y comercialización.', ['embutidos-tovarenses','bratwurst-tradicional','pan-artesanal-aleman']),
 route('r-agricultura','montana-que-alimenta','La montaña que alimenta','Cultivos, estacionalidad y cadenas de valor del territorio.', ['agricultura-estacional','fresas-con-crema','mercado-tovarense']),
 route('r-fermentacion','memoria-fermentacion','La memoria de la fermentación','Tradición cervecera, frutas y bebidas artesanales.', ['cerveceria-benitz','cerveza-negra-artesanal','licores-de-frutas']),
 route('r-cafe','cafe-strudel','Café de origen · Cultura cafetera','Origen, preparación, identidad y experiencia sensorial.', ['cafe-muhstall','cafe-cultura-sensorial']),
 route('r-bakery','bakery-artesanal-local','Bakery artesanal local · El arte de la masa','Panificación, pastelería y bollería como oficios de identidad.', ['pan-artesanal-aleman','strudel-de-manzana','selva-negra-cake']),
 route('r-cacao','cacao-origen','Cacao de origen · Identidad y transformación','Patrimonio cacaotero venezolano y transformación artesanal.', ['chocolates-moritz','cacao-identidad']),
 route('r-cocina','comida-tipica','Cocina tradicional del territorio','Recetas, patrimonio culinario y cultura de la mesa.', ['restaurante-bergland','la-casita-del-fondue','oktoberfest-platter']),
 route('r-naturaleza','senderos-con-sabor','Senderos con sabor','Paisajes productivos, patrimonio rural y gastronomía.', ['paseo-mirador','sendero-productores','mercado-tovarense']),
 route('r-despensa','despensa-montana','La despensa de la montaña','Conservas y productos de origen que prolongan la experiencia.', ['mermeladas-de-montana','despensa-identidad']),
];
// Compatibilidad con enlaces anteriores.
export function getRouteBySlug(slug:string|null|undefined){
 return routes.find(r=>r.slug===(slug==='en-familia'?'montana-que-alimenta':slug));
}
export function routeExperiences(slug:string|null|undefined){
 return getRouteBySlug(slug)?.experienceSlugs.flatMap(s=>experiences.filter(e=>e.slug===s))||[];
}
