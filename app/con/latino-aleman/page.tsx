import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { siteOrigin } from '@/lib/site-origin';
import { whatsappUrl } from '@/lib/contact';

const path='/con/latino-aleman';
export async function generateMetadata(): Promise<Metadata> {
 const url=siteOrigin()+path;
 const title='VIAJA con Latino Alemán | De un espacio disponible a una operación que genere valor';
 const description='Propuesta exploratoria de negocio: operación Café + Bakery simplificada, dirección profesional y autonomía económica. El inmueble conserva sus opciones de venta, hotel o negocio ancla.';
 const image=siteOrigin()+'/api/og/ancla/latino-aleman?v=2';
 return {title,description,robots:{index:false,follow:false},alternates:{canonical:url},
  openGraph:{title,description,url,siteName:'Venezuela Auténtica · VIAJA',type:'website',locale:'es_VE',images:[{url:image,width:1200,height:630,alt:title,type:'image/png'}]},
  twitter:{card:'summary_large_image',title,description,images:[image]}};
}

const paths=[
 {n:'01',title:'Operación delegada',lead:'La propiedad habilita. Nosotros construimos y operamos.',body:'Una parte del espacio se dedica a Café + Bakery, con menú corto, equipo local, procedimientos y resultados medibles. Los recursos se definen en un acuerdo; nuestra dirección se remunera mediante honorarios pactados.',condition:'Si la propiedad puede aportar recursos y desea delegar.'},
 {n:'02',title:'Operación con financiador',lead:'Un tercero aporta el capital. Nuestra empresa aporta capacidad operadora.',body:'La propiedad conserva el inmueble y habilita el uso, un socio financiero cubre inversión y capital de trabajo, y nuestra empresa desarrolla y dirige el negocio por mandato. Participaciones y derechos se negocian por separado.',condition:'Si existe financiación externa confirmada y condiciones compatibles.'},
 {n:'03',title:'Activación progresiva',lead:'No inmovilizar recursos antes de verificar demanda.',body:'Se valora empezar con un área reducida o una actividad previamente vendida y financiada. Si abrir todavía no es viable, puede prepararse un proyecto de negocio financiable mediante un encargo remunerado y acotado.',condition:'Sólo con gastos, personal, permisos y honorarios cubiertos.'},
];
const phases=[
 {n:'01',title:'Acordar para qué se quiere el activo',text:'¿Conservarlo, producir ingresos mientras se evalúa una venta, avanzar hacia un hotel o combinar alternativas? La prioridad la define la propiedad.'},
 {n:'02',title:'Identificar recursos y derechos',text:'Quién puede firmar, qué zonas se habilitan, condición de equipos, inversión, capital de trabajo, permisos, contratación y salida ordenada si se vende.'},
 {n:'03',title:'Validar una operación pequeña',text:'Acceso al sector Carrillo, clientes posibles, competencia, oferta diferenciada, ticket, costos, jornadas, equilibrio y responsable local. Sin extrapolar visitas turísticas a ventas.'},
 {n:'04',title:'Ejecutar, medir y ampliar sólo si funciona',text:'Contrato de operación, caja y resultados; después experiencias, acuerdos con productores y un posible ancla VIAJA, sin asumir nuevos compromisos por defecto.'},
];
const modules=[
 ['DIRECCIÓN EJECUTIVA · OPERAMOS','Estructura la operación, dirige responsables, gobierna resultados y desarrolla autonomía sin ocupar personalmente cada turno.'],
 ['INTEGRA','Producto Café + Bakery, fichas, procesos, costos, compras, calidad, formación y productividad.'],
 ['SCI','Recupera evidencia, contrasta demanda, mide indicadores, interpreta resultados y corrige decisiones.'],
 ['VIAJA','Si hay viabilidad y autorización, integra al establecimiento como posible empresa ancla y conecta experiencias gastronómicas.'],
 ['SELLO VALOR','Criterios propios de identidad, consistencia y curaduría en desarrollo; no es una certificación oficial.'],
];
const question=whatsappUrl('Hola, Rei. Vi la propuesta exploratoria VIAJA con Latino Alemán. Quisiera conversar sobre las opciones de activar una operación gastronómica y sus condiciones.');

export default function LatinoAlemanPage() {
 return <article className="pt-14 bg-[#F7F1E7] text-[#26372F]">
  <header className="border-b border-[#D5C9B7] px-5 sm:px-10 py-12 lg:py-20">
   <div className="max-w-6xl mx-auto grid md:grid-cols-[1.14fr_.86fr] gap-8 items-center">
    <div>
     <p className="text-[11px] sm:text-xs font-semibold tracking-[.22em] text-[#A5472F] uppercase">VENEZUELA AUTÉNTICA · NODO TURÍSTICO COLONIA TOVAR</p>
     <p className="mt-6 text-sm font-semibold text-[#A5472F]">Propuesta de empresa ancla · MVP 0.0</p>
     <h1 className="mt-2 !text-[#26372F] font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold leading-[1.07]">VIAJA con <span className="block text-[#A5472F]">Latino Alemán</span></h1>
     <p className="mt-6 text-xl sm:text-2xl font-semibold leading-snug">Tu marca, protagonista de un destino de valor.</p>
     <p className="mt-3 max-w-xl leading-relaxed text-[#625D54] text-sm sm:text-base">Un espacio que puede volver a producir valor. Construir una operación gastronómica simplificada, profesional y capaz de sostenerse económicamente, sin que la propiedad tenga que dirigirla todos los días.</p>
     <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#625D54]">No buscamos arrendar ni comprar el inmueble. Nuestra especialidad es desarrollar y operar negocios. La forma de financiar cada etapa se acuerda según los objetivos y recursos disponibles.</p>
     <div className="mt-7 flex flex-wrap gap-3">
      <a href="#opciones" className="rounded-full bg-[#A5472F] text-white px-6 py-3.5 text-sm font-bold hover:bg-[#873A26]">Ver formas de colaborar</a>
      <a href="#decisiones" className="rounded-full border border-[#A5472F] text-[#A5472F] px-6 py-3.5 text-sm font-semibold">Qué necesitamos definir</a>
     </div>
     <p className="mt-5 text-xs text-[#625D54]">Es una hipótesis de colaboración. No existe contrato, reapertura autorizada, financiación, alianza turística ni rentabilidad asegurada.</p>
    </div>
    <div className="relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden rounded-3xl border border-[#D5C9B7] shadow-sm">
     <Image src="/images/identidad/bakery.webp" alt="Referencia editorial de panificación; no corresponde al inmueble ni a los productos de Latino Alemán" fill priority sizes="(max-width: 768px) 90vw, 42vw" className="object-cover"/>
     <div className="absolute inset-x-0 bottom-0 bg-[#16352F]/90 text-[#F7F1E7] p-4 text-sm font-semibold">Café · Bakery · Gestión · Autonomía</div>
    </div>
   </div>
  </header>

  <section className="mx-auto max-w-6xl px-5 sm:px-10 py-12 lg:py-16">
   <p className="uppercase tracking-widest text-xs font-bold text-[#85642F]">El modelo empresarial</p>
   <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold">Primero una operación. Luego nuevas posibilidades.</h2>
   <p className="mt-4 max-w-3xl leading-relaxed text-sm sm:text-base">Un punto Café + Bakery, inicialmente pequeño y enfocado en ventas, debe demostrar contribución y capacidad para pagar sus obligaciones. El equipo trabaja la operación cotidiana; nuestra empresa la dirige mediante un mandato con autoridad, recursos e indicadores. Autónomo significa que el negocio puede sostener su funcionamiento, no que pueda abrir sin financiación inicial.</p>
   <div className="grid md:grid-cols-3 gap-4 mt-8">
    {[
     ['Ingresos presentes','La actividad económica puede sustituir un activo inactivo por un establecimiento con ventas y resultados verificables.'],
     ['Opciones de propiedad','Operar no obliga a desistir de vender ni del proyecto hotelero; cada alternativa exige derechos de uso y salida compatibles.'],
     ['Posible ancla de VIAJA','Después de validar el negocio, puede explorarse su rol dentro del turismo gastronómico, con acuerdos e ingresos independientes.'],
    ].map((v,i)=><div key={v[0]} className="p-6 rounded-2xl bg-white/80 border border-[#D9CBAE]">
     <p className="text-[#A5472F] text-xl font-bold">0{i+1}</p>
     <h3 className="mt-4 text-lg font-bold">{v[0]}</h3><p className="mt-3 leading-relaxed text-sm text-[#42564C]">{v[1]}</p>
    </div>)}
   </div>
  </section>

  <section id="opciones" className="bg-white border-y border-[#E6DCC8] px-5 sm:px-10 py-12 lg:py-16">
   <div className="max-w-6xl mx-auto">
    <p className="uppercase tracking-widest text-xs font-bold text-[#85642F]">Flexibilidad sin perder responsabilidad</p>
    <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold">Tres caminos para un mismo objetivo.</h2>
    <p className="mt-4 text-sm sm:text-base max-w-3xl">La decisión depende de qué quiere la propiedad y qué recursos están disponibles. Ninguna opción supone que nuestros honorarios, el inventario o la nómina se pagarán solos.</p>
    <div className="grid md:grid-cols-3 gap-4 mt-8">
     {paths.map(x=><div key={x.n} className="rounded-2xl bg-[#F7F1E7] border border-[#D9CBAE] p-6">
      <span className="text-[#A5472F] text-2xl font-bold">{x.n}</span><h3 className="mt-4 text-xl font-bold">{x.title}</h3>
      <p className="mt-3 text-sm font-bold text-[#A5472F]">{x.lead}</p>
      <p className="mt-3 text-sm leading-relaxed">{x.body}</p>
      <p className="mt-5 border-t border-[#D9CBAE] pt-4 text-xs text-[#625D54]">{x.condition}</p>
     </div>)}
    </div>
   </div>
  </section>

  <section className="mx-auto max-w-6xl px-5 sm:px-10 py-12 lg:py-16">
   <p className="uppercase tracking-widest text-xs font-bold text-[#85642F]">La decisión del propietario</p>
   <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold">Más opciones no significa prometer mayor precio.</h2>
   <div className="grid md:grid-cols-3 gap-4 mt-8">
    {[
     ['Conservar y generar ingresos','Si se sostiene con resultados, una operación puede proporcionar ingreso periódico sin necesidad de que los dueños estén presentes en la gestión diaria.'],
     ['Mantener una alternativa de venta','Una operación documentada puede aportar información a un comprador, pero también generar obligaciones. El efecto sobre el valor depende de cifras, contratos y evaluación independiente.'],
     ['Preparar un futuro hotel','La experiencia comercial, los procesos y la información financiera pueden aportar antecedentes útiles al proyecto. La financiación hotelera exige evaluación propia, no se aprueba por tener ventas en una cafetería.'],
    ].map(v=><div key={v[0]} className="rounded-2xl border border-[#D9CBAE] bg-white/75 p-6">
     <h3 className="text-lg font-bold">{v[0]}</h3><p className="mt-3 text-sm leading-relaxed text-[#42564C]">{v[1]}</p>
    </div>)}
   </div>
  </section>

  <section id="decisiones" className="bg-[#16352F] px-5 sm:px-10 py-12 lg:py-16 text-[#F7F1E7]">
   <div className="max-w-6xl mx-auto">
    <p className="uppercase tracking-widest text-xs text-[#E4C493] font-bold">Decisiones antes de la ejecución</p>
    <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[#F7F1E7] font-bold">Elegir rápido. Comprometer sólo lo viable.</h2>
    <div className="grid md:grid-cols-2 gap-4 mt-8">
     {[
      ['01 · Prioridad de propiedad','¿Usar una parte, conservar el inmueble, venderlo o desarrollar un hotel? Deben acordarlo quienes tengan facultades de decisión.'],
      ['02 · Recursos y derechos','Qué instalaciones están utilizables, quién cubre adecuaciones, inventario, personal y capital de trabajo, y qué ocurre si la propiedad se vende.'],
      ['03 · Mercado y caja','Acceso real al sector Carrillo, demanda, horarios, competencia, menú, precio, costos, punto de equilibrio y capacidad local.'],
      ['04 · Dirección y gobierno','Mandato, atribuciones, rendición de cuentas, honorarios anticipados, duración, protección de la identidad y salida ordenada.'],
     ].map(v=><div key={v[0]} className="border border-[#F7F1E7]/30 bg-white/10 p-6 rounded-2xl">
      <h3 className="font-bold text-lg text-[#F7F1E7]">{v[0]}</h3><p className="mt-3 text-sm text-[#E4DFD6] leading-relaxed">{v[1]}</p>
     </div>)}
    </div>
    <p className="mt-8 text-sm text-[#E4DFD6]">Si no existe un pagador, capital o autorización de uso, no se abre. Puede prepararse un proyecto financiable únicamente si el trabajo de estructuración también cuenta con una contratación legítima.</p>
   </div>
  </section>

  <section className="mx-auto max-w-6xl px-5 sm:px-10 py-12 lg:py-16">
   <p className="uppercase tracking-widest text-xs font-bold text-[#85642F]">Capacidad compartida · High Touch + High Tech</p>
   <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold">Una empresa operadora, varias capacidades coordinadas.</h2>
   <div className="grid md:grid-cols-2 gap-4 mt-8">
    {[
     ['Dirección Ejecutiva · OPERAMOS','Diseño de negocio, dirección, supervisión y rendición de cuentas por mandato remunerado.'],
     ['INTEGRA','Producto, procesos, costos, compras, servicio, productividad, equipo y autonomía.'],
     ['SCI','Inteligencia comercial y territorial, indicadores, decisiones y aprendizaje reutilizado.'],
     ['VIAJA','Articulación futura del establecimiento como posible empresa ancla, experiencia y acceso a mercado, sin presuponer ventas ni convenios.'],
     ['Sello Valor','Criterios privados de identidad y curaduría en desarrollo; no certificación ni aval oficial.'],
    ].map(v=><div key={v[0]} className="border-l-4 border-[#A5472F] rounded-r-xl bg-white/75 p-5"><h3 className="font-bold">{v[0]}</h3><p className="mt-2 text-sm leading-relaxed text-[#42564C]">{v[1]}</p></div>)}
   </div>
   <div className="mt-10 rounded-2xl bg-white border border-[#D9CBAE] p-7">
    <h3 className="text-2xl font-[family-name:var(--font-display)] font-bold">La siguiente conversación decide qué estudiar.</h3>
    <p className="mt-3 text-sm sm:text-base leading-relaxed">Primero necesitamos comprender la prioridad de Latino Alemán, la disponibilidad del inmueble y la posibilidad de financiar una operación. Con esa información elegimos la modalidad; no pedimos compromisos antes de conocer las condiciones.</p>
    <div className="mt-6 flex flex-wrap gap-3">
     <a href={whatsappUrl('Hola, Rei. He revisado la propuesta exploratoria para Latino Alemán. Me gustaría conversar sobre las opciones para generar ingresos y las condiciones de colaboración.')} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#A5472F] text-white px-6 py-3.5 text-sm font-bold hover:bg-[#873A26]">Conversar sobre las opciones</a>
     <Link href="/" className="rounded-full border border-[#A5472F]/40 text-[#A5472F] px-6 py-3.5 text-sm font-semibold">Conocer VIAJA</Link>
    </div>
   </div>
  </section>

  <footer className="mx-auto max-w-6xl px-5 sm:px-10 py-8 border-t border-[#D5C9B7] text-xs leading-relaxed text-[#625D54]">
   <p>Propuesta conceptual independiente. No existe alianza, contrato, autorización de uso, financiación ni operación comercial acreditada. El posible rol de empresa ancla y los derechos de VIAJA se negociarían por separado. Sin venta, arriendo, equity ni rentabilidad comprometidos.</p>
   <p className="mt-3">Imagen de panadería ilustrativa con créditos de <a href="/images/identidad/creditos.html" className="underline">VIAJA</a>; no muestra instalaciones ni productos de Latino Alemán.</p>
  </footer>
 </article>;
}
