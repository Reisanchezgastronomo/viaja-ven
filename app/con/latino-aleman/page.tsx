import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAnchorProposal } from '@/lib/anchor-proposals';
import { siteOrigin } from '@/lib/site-origin';
import { whatsappUrl } from '@/lib/contact';

const slug = 'latino-aleman';
const p = getAnchorProposal(slug)!;
const pagePath = '/con/latino-aleman';

export async function generateMetadata(): Promise<Metadata> {
 const url = siteOrigin() + pagePath;
 const title = 'VIAJA con Latino Alemán | Propuesta de operación delegada y empresa ancla';
 const description = 'Una operación propia de Café + Bakery, dirigida profesionalmente y con autonomía. Después, una posible empresa ancla para experiencias de turismo gastronómico en Colonia Tovar. Propuesta exploratoria.';
 const image = siteOrigin() + '/api/og/ancla/latino-aleman?v=1';
 return {title,description,robots:{index:false,follow:false},alternates:{canonical:url},
  openGraph:{title,description,url,siteName:'Venezuela Auténtica · VIAJA',type:'website',locale:'es_VE',images:[{url:image,width:1200,height:630,alt:title,type:'image/png'}]},
  twitter:{card:'summary_large_image',title,description,images:[image]}};
}

const phases = [
 {n:'01',title:'Definir un acuerdo viable',body:'Verificar uso legítimo del inmueble, disponibilidad, titulares con autoridad, condiciones de salida, instalaciones, servicios, permisos y presupuesto. Sin inmovilizar capital antes de esa decisión.'},
 {n:'02',title:'Activar una unidad controlada',body:'Café de especialidad y panificación de carta reducida, con una zona inicial delimitada, equipamiento comprobado, personal y capital de trabajo financiados por la operación.'},
 {n:'03',title:'Dirigir para lograr autonomía',body:'Gestión delegada por mandato remunerado, equipo local responsable, procesos, fichas, indicadores de ventas, costes, caja, calidad y productividad. Menos dependencia de la presencia cotidiana del propietario o del director.'},
 {n:'04',title:'Convertirla en ancla si funciona',body:'Una vez demostrada la viabilidad del negocio, evaluar degustaciones, experiencias, proveedores y relaciones comerciales mediante VIAJA, INTEGRA y SCI, con acuerdos y economía separados.'},
];
const cards = [
 {title:'Un Café + Bakery que pueda sostenerse',text:'El primer resultado no es turismo ni eventos: es un negocio gastronómico de tamaño adecuado que venda producto, atienda bien y genere contribución y caja medibles.'},
 {title:'Dirección ejecutiva sin operar personalmente cada turno',text:'Nuestra empresa diseña y dirige la operación, implanta métodos y supervisa resultados. Un responsable local y un equipo autorizado ejecutan la rutina.'},
 {title:'Un nodo comercial que nace de una operación real',text:'Después de demostrar el negocio, el establecimiento podría recibir experiencias gastronómicas, impulsar productores y funcionar como punto de relaciones empresariales de Venezuela Auténtica.'},
];
const contact = whatsappUrl('Hola, Rei. Revisé la propuesta exploratoria VIAJA con Latino Alemán. Me gustaría conversar sobre un mandato de operación delegada, recursos y condiciones para evaluar su viabilidad.');

export default function LatinoAlemanPage() {
 return <article className="bg-[#F7F1E7] text-[#26372F] pt-14">
  <header className="px-5 sm:px-10 py-14 lg:py-20 border-b border-[#D5C9B7]">
   <div className="mx-auto max-w-6xl grid md:grid-cols-[1.13fr_.87fr] gap-10 items-center">
    <div>
     <p className="text-xs uppercase tracking-[.22em] font-semibold text-[#A5472F]">Venezuela Auténtica · VIAJA con Latino Alemán</p>
     <p className="text-xs uppercase tracking-[.15em] mt-5 text-[#85642F] font-semibold">Propuesta exploratoria de operación delegada</p>
     <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold leading-[1.08] mt-5">Primero, un negocio que <span className="text-[#A5472F]">funcione por sí mismo.</span></h1>
     <p className="mt-6 text-lg sm:text-xl leading-relaxed">Después, una empresa ancla para crear nuevas oportunidades desde la gastronomía y la identidad de Colonia Tovar.</p>
     <p className="mt-4 text-sm sm:text-base text-[#625D54] leading-relaxed">Nuestra propuesta es evaluar la gestión profesional de una unidad Café + Bakery en Latino Alemán: un formato delimitado, personal capacitado, indicadores de desempeño y autonomía operativa. La articulación con VIAJA se construye sobre esa base, no la sustituye.</p>
     <div className="mt-8 flex flex-wrap gap-3">
      <a href="#modelo" className="rounded-full bg-[#A5472F] px-6 py-3.5 text-white font-semibold text-sm hover:bg-[#873A26]">Conocer el modelo</a>
      <a href="#condiciones" className="rounded-full border border-[#A5472F] text-[#A5472F] px-6 py-3.5 font-semibold text-sm">Condiciones de viabilidad</a>
     </div>
     <p className="mt-5 text-xs text-[#625D54]">Esta es una demostración conceptual. No representa acuerdo, reapertura autorizada, arrendamiento, hotel ni ruta comercial activa.</p>
    </div>
    <div className="relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden rounded-3xl shadow-sm border border-[#D5C9B7]">
     <Image src={p.artwork} alt="Fotografía editorial ilustrativa de panificación; no corresponde a las instalaciones ni a productos de Latino Alemán" fill priority sizes="(max-width: 768px) 90vw, 42vw" className="object-cover"/>
     <div className="absolute bottom-0 inset-x-0 bg-[#16352F]/90 text-[#F7F1E7] px-5 py-4 text-sm font-semibold">Café · Bakery · Autonomía · Identidad territorial</div>
    </div>
   </div>
  </header>

  <section id="modelo" className="max-w-6xl mx-auto px-5 sm:px-10 py-14 lg:py-20">
   <p className="text-xs tracking-widest uppercase text-[#85642F] font-bold">La lógica empresarial</p>
   <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mt-2">Operar primero. Convertir en ancla después.</h2>
   <p className="mt-5 max-w-3xl text-sm sm:text-base leading-relaxed">Latino Alemán tiene un antecedente gastronómico documentado en el sector Carrillo. La oportunidad no consiste en repetir el restaurante histórico ni en ocupar todo el inmueble: consiste en comprobar si un formato compacto puede producir resultados, con una dirección independiente y responsabilidades definidas.</p>
   <div className="grid md:grid-cols-3 gap-4 mt-9">
    {cards.map((c,i)=><div key={c.title} className="bg-white/80 border border-[#D9CBAE] rounded-2xl p-6">
     <p className="text-[#A5472F] text-xl font-[family-name:var(--font-display)] font-bold">0{i+1}</p>
     <h3 className="font-bold text-lg mt-4">{c.title}</h3>
     <p className="mt-3 text-sm text-[#42564C] leading-relaxed">{c.text}</p>
    </div>)}
   </div>
  </section>

  <section className="px-5 sm:px-10 py-14 lg:py-20 bg-white border-y border-[#E6DCC8]">
   <div className="max-w-6xl mx-auto">
    <p className="text-xs tracking-widest uppercase text-[#85642F] font-bold">Desarrollo por decisiones, no por promesas</p>
    <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mt-2">Cuatro etapas. Una puerta de decisión en cada una.</h2>
    <div className="grid sm:grid-cols-2 gap-4 mt-9">
     {phases.map(x=><div key={x.n} className="rounded-2xl bg-[#F7F1E7] border border-[#D9CBAE] p-6">
      <p className="text-[#A5472F] text-2xl font-bold">{x.n}</p><h3 className="font-bold text-lg mt-3">{x.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#42564C]">{x.body}</p>
     </div>)}
    </div>
    <p className="mt-5 text-xs text-[#625D54]">Un horizonte inicial de aproximadamente 90 días puede servir para estructurar una prueba remunerada, sujeto a viabilidad, calendario y contrato. No es una fecha de apertura comprometida.</p>
   </div>
  </section>

  <section className="max-w-6xl mx-auto px-5 sm:px-10 py-14 lg:py-20">
   <p className="text-xs tracking-widest uppercase text-[#85642F] font-bold">High Touch + High Tech</p>
   <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mt-2">Una plataforma empresarial, funciones diferentes.</h2>
   <div className="grid md:grid-cols-2 gap-4 mt-8">
    {[
     ['Dirección Ejecutiva · OPERAMOS','Asume por contrato la dirección y coordinación profesional, con autoridad, presupuesto, equipo local, rendición de cuentas y remuneración.'],
     ['INTEGRA','Diseña la oferta Café + Bakery, estandariza producto, costos, compras, calidad, servicio, productividad y formación.'],
     ['SCI','Recupera el conocimiento empresarial, analiza ventas, costos, señales de mercado, decisiones y resultados para corregir y aprender.'],
     ['VIAJA · Venezuela Auténtica','Explora después del negocio viable el papel de Latino Alemán como empresa ancla y punto de partida para experiencias gastronómicas acordadas.'],
     ['Sello Valor','Aplica criterios privados en desarrollo para identidad, consistencia y curaduría; no representa certificación oficial ni aval otorgado.'],
    ].map((v)=><div key={v[0]} className="border-l-4 border-[#A5472F] bg-white/70 rounded-r-xl p-5"><h3 className="font-bold">{v[0]}</h3><p className="mt-2 text-sm leading-relaxed text-[#42564C]">{v[1]}</p></div>)}
   </div>
  </section>

  <section id="condiciones" className="bg-[#16352F] text-[#F7F1E7] px-5 sm:px-10 py-14 lg:py-20">
   <div className="max-w-6xl mx-auto">
    <p className="text-xs tracking-widest uppercase text-[#E4C493] font-bold">La economía y el gobierno del acuerdo</p>
    <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold mt-2 text-[#F7F1E7]">Cada parte aporta lo suyo. Cada resultado se mide por separado.</h2>
    <div className="grid md:grid-cols-2 gap-5 mt-9">
     <div className="rounded-2xl border border-[#F7F1E7]/30 bg-white/10 p-6">
      <h3 className="font-bold text-xl text-[#F7F1E7]">La propiedad</h3>
      <p className="mt-3 text-sm leading-relaxed">Conserva la titularidad e identidad del inmueble. Debe validar la disponibilidad y autorización de uso, acordar inversiones, recursos operativos, capital de trabajo, obligaciones legales y un mecanismo de supervisión y terminación.</p>
     </div>
     <div className="rounded-2xl border border-[#F7F1E7]/30 bg-white/10 p-6">
      <h3 className="font-bold text-xl text-[#F7F1E7]">Nuestra empresa operadora</h3>
      <p className="mt-3 text-sm leading-relaxed">Aporta dirección, método, supervisión, diseño de producto, control económico y desarrollo de equipo bajo un mandato definido. Honorarios de gestión anticipados y, si conviene, incentivos sujetos a resultados verificables y acuerdo escrito.</p>
     </div>
    </div>
    <p className="mt-7 text-sm leading-relaxed text-[#E4DFD6]">No proponemos asumir un alquiler de largo plazo, comprar el inmueble ni financiar su reapertura. Una eventual participación societaria requeriría valoración, gobierno y negociación independientes; nunca sustituye automáticamente la remuneración de la dirección.</p>
    <div className="mt-8 border-t border-[#F7F1E7]/30 pt-6 grid md:grid-cols-2 gap-5 text-sm">
      <div><p className="font-bold text-[#E4C493]">Economía del punto de venta</p><p className="mt-2">Ventas netas − costos variables − costos fijos − gestión − reposiciones = resultado del establecimiento, con hipótesis y datos reales por contrastar.</p></div>
      <div><p className="font-bold text-[#E4C493]">Economía de la plataforma</p><p className="mt-2">Honorarios e incentivos efectivamente cobrados − equipo, tiempo y soporte = contribución de nuestra empresa. VIAJA sólo genera ingresos propios si se acuerdan y cobran servicios diferenciados.</p></div>
    </div>
   </div>
  </section>

  <section className="max-w-6xl mx-auto px-5 sm:px-10 py-14 lg:py-20">
   <p className="text-xs uppercase tracking-widest text-[#85642F] font-bold">Condiciones antes de activar</p>
   <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl mt-2 font-bold">El próximo paso no es una obra. Es una decisión empresarial.</h2>
   <p className="mt-5 max-w-3xl leading-relaxed">La conversación inicial debe determinar qué está disponible realmente, quién tiene capacidad para autorizar el acuerdo, qué inversión y capital de trabajo puede financiarse, cuál es el formato mínimo y qué garantías existen para una operación que pueda cerrarse o devolverse ordenadamente si cambia el destino del inmueble.</p>
   <div className="mt-7 rounded-2xl border border-[#D9CBAE] bg-white p-6">
    <h3 className="font-bold text-lg">Criterio de continuidad</h3>
    <p className="mt-3 text-sm leading-relaxed text-[#42564C]">Avanzamos únicamente si existen condiciones de uso claras, recursos para operar, autoridad suficiente, capacidad de equipo y una ruta razonable a la contribución económica. Si no existen, la opción responsable es no reabrir todavía. El posible desarrollo hotelero futuro es independiente de esta propuesta.</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <a href={contact} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#A5472F] px-6 py-3.5 text-white text-sm font-bold hover:bg-[#873A26]">Conversar sobre las condiciones</a>
      <Link href="/" className="rounded-full border border-[#A5472F]/40 px-6 py-3.5 text-sm text-[#A5472F] font-semibold">Conocer VIAJA</Link>
    </div>
   </div>
  </section>

  <footer className="border-t border-[#D5C9B7] max-w-6xl mx-auto px-5 sm:px-10 py-8 text-xs leading-relaxed text-[#625D54]">
   <p><strong>Propuesta de exploración empresarial.</strong> No constituye oferta vinculante, acuerdo de explotación, alianza turística, promesa de rentabilidad ni autorización de uso. La propiedad y la plataforma conservan sus derechos respectivos.</p>
   <p className="mt-3">Antecedente público: <a className="underline" href={p.source.url} target="_blank" rel="noopener noreferrer">{p.source.label}</a>. La información histórica no demuestra operación actual. Imagen ilustrativa de panificación, no fotografía de Latino Alemán. <a className="underline" href="/images/identidad/creditos.html">Créditos</a>.</p>
  </footer>
 </article>;
}
