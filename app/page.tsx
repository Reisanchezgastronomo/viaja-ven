'use client';
import CaptacionSCI from "../components/CaptacionSCI";

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Image from 'next/image';
import RouteCard from '@/components/RouteCard';
import SearchOverlay from '@/components/SearchOverlay';
import { useScrollReveal } from '@/lib/useScrollReveal';
import { routes } from '@/lib/mock/routes';
import { zoowaArt, territoryPhotos } from '@/lib/editorial-media';
import { foodHref, zoowaReference } from '@/lib/mock/food-directory';
import { viajaSections } from '@/lib/viaja-navigation';


export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);

  const whyRef = useScrollReveal<HTMLElement>({ staggerChildren: true, staggerDelay: 100 });
  const ctaRef = useScrollReveal<HTMLElement>();

  return (
    <>
      <div className="page-enter">
        {/* Hero editorial | conserva el explorador, cambia la presencia gráfica */}
        <section className="bg-[#F3F0E9]">
          <div className="mx-auto grid min-h-[560px] max-w-[1720px] grid-cols-1 lg:min-h-[710px] lg:grid-cols-[45%_55%]">
            <div className="relative z-10 flex items-center px-6 pb-12 pt-28 sm:px-12 lg:pb-20 lg:pt-28 lg:pl-[max(3rem,calc((100vw-1280px)/2))] lg:pr-10">
              <div className="max-w-[650px]">
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-dark">Plataforma de turismo gastronómico</p>
                <h1 className="font-[family-name:var(--font-editorial)] text-[#30231E] text-[clamp(3.3rem,5.4vw,6rem)] font-normal leading-[1.04] tracking-[-0.035em]">
                  <span className="block text-primary-dark">VIAJA</span><span className="block text-[#30231E]">Venezuela</span>
                </h1>
                {/* Franja tricolor tomada del logotipo original de Venezuela Auténtica, sin modificar el activo. */}
                <div role="img" aria-label="Tricolor venezolano con ocho estrellas" className="relative mt-1 w-[min(82%,360px)] aspect-[740/88] bg-no-repeat bg-bottom" style={{ backgroundImage: "url('/brand/venezuela-autentica-original.png')", backgroundSize: '100% 326.53%' }}>
                  {/* Las estrellas acompañan la curva de la franja azul del logotipo original. */}
                  {[ [263,129], [283,131], [303,133], [323,134], [343,135], [363,134], [383,133], [403,132] ].map(([x,y]) => <span key={x} aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 font-sans text-[clamp(5px,1.5vw,8px)] leading-none text-white" style={{left:`${x/740*100}%`,top:`${(y-111)/49*100}%`}}>★</span>)}
                </div>
                <p className="mt-4 max-w-[485px] font-[family-name:var(--font-editorial)] text-[clamp(1.45rem,2vw,1.9rem)] leading-[1.32] text-[#392C26]">
                  Descubre Venezuela a través de su patrimonio, su cultura y sus sabores.
                </p>
                <p className="mt-5 max-w-[490px] text-[15px] leading-[1.85] text-[#51443C] sm:text-base">
                  Desde una merienda de tradición hasta una escapada completa. Descubre menús, experiencias, alojamiento y transporte; compara opciones y solicita tu precio total antes de contratar.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a href="#servicios" className="inline-flex min-h-12 items-center justify-center bg-[#720F22] px-7 text-sm font-semibold text-white transition hover:bg-[#8A1528]">Explorar VIAJA <span className="ml-3" aria-hidden="true">↗</span></a>
                  <a href="#para-empresas" className="inline-flex min-h-12 items-center border-b border-[#720F22] text-sm font-semibold text-[#720F22] hover:text-[#A52E25]">Vende con VIAJA</a>
                </div>
                <p className="mt-7 text-[11px] uppercase tracking-[0.18em] text-[#6D6058]">Demostrador comercial · Disponibilidad por confirmar</p>
              </div>
            </div>
            <div className="relative min-h-[360px] overflow-hidden bg-[#B5A69A] sm:min-h-[500px] lg:min-h-[710px]">
              <Image
                src={territoryPhotos.coloniaPortada.url}
                alt="Paisaje de montaña y chalets tradicionales de La Colonia Tovar, Aragua, Venezuela"
                fill
                unoptimized
                priority
                sizes="(max-width: 1023px) 100vw, 55vw"
                className="object-cover object-center"
              />
              <div className="absolute bottom-0 inset-x-0 bg-[#251A13]/55 px-5 py-3 text-xs text-white sm:px-8">
                La Colonia Tovar · Aragua · <a href={territoryPhotos.coloniaPortada.source} className="underline" target="_blank" rel="noopener noreferrer">{territoryPhotos.coloniaPortada.author}</a> · <a href={territoryPhotos.coloniaPortada.licenseUrl} className="underline" target="_blank" rel="noopener noreferrer">{territoryPhotos.coloniaPortada.license}</a> · encuadre adaptado
              </div>
            </div>
          </div>
        </section>

        <nav id="servicios" aria-label="Servicios de VIAJA" className="scroll-mt-24 border-b border-line bg-[#FFFCF8]">
          <div className="mx-auto max-w-7xl px-6 py-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-[family-name:var(--font-editorial)] text-3xl text-[#30231E]">¿Qué quieres descubrir?</h2>
              <button onClick={() => setSearchOpen(true)} className="text-sm font-semibold text-primary-dark underline underline-offset-4 min-h-11">Buscar experiencias</button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-x-4 sm:grid-cols-3 lg:grid-cols-7">
              {viajaSections.map(item => <a key={item.id} href={item.href} className="group flex min-h-[70px] items-center justify-between gap-2 border-t border-line py-3 text-primary-dark hover:border-primary-dark focus-visible:outline-2 focus-visible:outline-primary-dark"><span><span className="block text-sm font-semibold sm:text-base">{item.label}</span>{'description' in item && <span className="mt-1 block text-[11px] font-normal text-text-muted">{item.description}</span>}</span><span aria-hidden="true" className="text-xs text-primary-soft">↗</span></a>)}
            </div>
            <p className="mt-4 text-sm text-text-muted">Elige tu experiencia, solicita por WhatsApp y acuerda el precio y las condiciones antes de pagar.</p>
          </div>
        <div className="border-t border-line bg-[#FFFCF8]">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 px-6 py-6 sm:flex-row sm:items-center sm:gap-7">
            <a href="#sello-valor" className="shrink-0 border-l-4 border-[#A52E25] pl-4 text-primary-dark"><span className="block font-[family-name:var(--font-editorial)] text-2xl leading-tight">Sello Valor</span><span className="text-xs text-[#51443C]">Tradición · Excelencia · Inmersión</span></a>
            <p className="max-w-3xl text-sm leading-relaxed text-[#51443C]">Nuestro estándar privado para interpretar el patrimonio y la cultura a través del turismo gastronómico y verificar la calidad de la oferta. MASTERITY OPS prepara y acompaña su ejecución. El catálogo de muestra está pendiente de evaluación.</p>
          </div>
        </div>
        </nav>
        <section className="border-b border-line bg-[#F3F0E9]">
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 py-8 md:grid-cols-[minmax(180px,240px)_1fr_auto]">
            <figure className="m-0"><div className="relative aspect-[16/9] overflow-hidden"><Image src={zoowaArt.url} alt={zoowaArt.alt} fill sizes="(max-width:639px) 100vw,180px" className="object-cover"/></div><figcaption className="mt-1 text-[11px] text-text-muted">Ilustración VIAJACon</figcaption></figure><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-dark">VIAJACon · Merienda de tradición coloniera</p><h2 className="mt-2 font-[family-name:var(--font-editorial)] text-4xl text-[#30231E]">Zoowa Kaffee</h2><p className="mt-2 text-sm text-text-main">{zoowaReference.includes} Un mismo precio de temporada propuesto para distintos establecimientos, con sus propias expresiones de la tradición.</p><p className="mt-3 text-2xl font-semibold text-primary-dark tabular-nums">{zoowaReference.amount} <span className="text-sm font-normal">{zoowaReference.unit}</span></p><p className="mt-1 text-xs text-text-muted">{zoowaReference.status}. No es una tarifa vigente.</p></div>
            <div className="flex flex-col items-start gap-2"><a href={foodHref({nodo:'colonia',oferta:'zoowa-kaffee',origen:'viajacon',edicion:'colonia-demo'})} className="inline-flex min-h-12 items-center justify-center bg-primary-dark px-5 text-sm font-semibold text-white hover:bg-primary">Ver Zoowa Kaffee ↗</a><a href="/programas/maestros-cafe-horno" className="inline-flex min-h-12 items-center border-b border-primary-dark text-sm font-semibold text-primary-dark">Maestros del café y del horno ↗</a></div>
          </div>
        </section>

        {/* Navegación interna: no son plataformas distintas ni catálogos repetidos */}
        <nav aria-label="Destinos VIAJA" className="border-b border-line bg-[#FFFCF8]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-9 gap-y-4 px-6 py-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.20em] text-primary-dark">Descubre Aragua</span>
            <a href="#rutas" className="border-b border-primary-dark pb-1 text-sm font-semibold text-[#30231E]">La Colonia Tovar</a>
            <a href="#costa" className="pb-1 text-sm font-semibold text-[#30231E] hover:text-primary-dark">Montaña, Cacao y Mar ↗</a>
            <span className="ml-auto text-xs text-text-muted">Un VIAJA · Diferentes territorios</span>
          </div>
        </nav>

        {/* ── Curated Routes ── */}
        <section id="rutas" className="scroll-mt-20 bg-[#F3F0E9] py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary-dark">Rutas gastronómicas · La Colonia Tovar</p>
            <h2 className="max-w-4xl font-[family-name:var(--font-editorial)] font-normal text-[clamp(2.7rem,4.7vw,4.8rem)] leading-[1.05] text-primary-dark mb-5">
              <span className="text-[#30231E]">La Colonia Tovar, a través de sus</span> <span className="text-[#A52E25]">sabores</span>
            </h2>
            <p className="text-base text-text-main mb-12 max-w-xl leading-relaxed">
              Elige uno de los tres recorridos gastronómicos y descubre sus experiencias. Si prefieres buscar por tipo de producto o actividad, utiliza el explorador por categorías.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
              {routes.map((route, index) => (
                <div key={route.id}>
                  <RouteCard route={route} index={index} />
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-7">
              <p className="text-sm text-text-muted">Tres rutas de muestra · {routes.map(route => `${route.title}: ${route.experienceSlugs.length}`).join(' · ')} experiencias</p>
              <Button href="/explore" variant="secondary">Explorar por categorías</Button>
            </div>
          </div>
        </section>

        {/* Corredor visible en la misma portada; sustituye el antiguo nodo conceptual */}
        <section id="costa" className="scroll-mt-20 bg-[#FFFCF8] py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-16">
            <div className="relative min-h-[385px] overflow-hidden bg-[#C5C5B4] sm:min-h-[530px]">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/0/02/Cacao_Chuao_1.jpg"
                alt="Patio de secado de cacao de Chuao, Aragua, Venezuela"
                fill
                unoptimized
                sizes="(max-width: 1023px) 100vw, 52vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-[#251A13]/55 px-5 py-3 text-xs text-white">
                Chuao · Patrimonio cacaotero
              </div>
            </div>
            <div className="max-w-[490px] lg:py-10">
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-dark">Corredor de turismo gastronómico</p>
              <h2 className="font-[family-name:var(--font-editorial)] text-[clamp(2.9rem,4.6vw,5.2rem)] font-normal leading-[1.06] tracking-[-0.02em] text-primary-dark">
                <span className="text-[#785319]">Montaña,</span> <span className="text-[#78452E]">Cacao</span> <span className="text-[#30231E]">y</span> <span className="text-[#245886]">Mar</span>
              </h2>
              <p className="mt-7 text-base leading-[1.9] text-[#51443C]">
                De La Colonia Tovar a Choroní, a través de Costa de Maya, Puerto Maya, Cepe y Chuao. Historias agrícolas, oficios y sabores que conectan la montaña y el Caribe.
              </p>
              <a href="/destinos/montana-cacao-y-mar" className="mt-9 inline-flex min-h-12 items-center border-b border-primary-dark text-sm font-semibold text-primary-dark hover:text-primary">
                Descubrir el corredor <span className="ml-4" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* Explicación de producto en una sola sección; sin segundo catálogo ni iconos decorativos */}
        <section ref={whyRef} className="reveal border-t border-line bg-[#F3F0E9] py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <p className="text-xs uppercase font-semibold tracking-[0.22em] text-primary-dark">Descubrir · Elegir · Planificar</p>
              <h2 className="mt-5 font-[family-name:var(--font-editorial)] text-[clamp(2.6rem,4.5vw,4.6rem)] font-normal leading-[1.08] text-[#30231E]">
                Cada ruta, una manera de acercarse al <span className="text-[#A52E25]">territorio.</span>
              </h2>
            </div>
            <div className="max-w-lg space-y-6 pt-2 text-[15px] leading-[1.9] text-text-main sm:pt-12">
              <p>Elige la experiencia que despierta tu curiosidad, explora sus etapas y prepara un recorrido a tu ritmo.</p>
              <p>VIAJA reúne servicios de prestadores independientes. Elige, solicita y confirma el precio, las inclusiones y la disponibilidad antes de pagar. VIAJACon activa nuevas experiencias que pueden permanecer en el catálogo todo el año.</p>
              <a href="/#rutas" className="inline-flex min-h-12 items-center border-b border-primary-dark text-sm font-semibold text-primary-dark hover:text-primary">Elegir ruta gastronómica <span className="ml-3" aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-6 py-12"><CaptacionSCI /></div>
        {/* ── Bottom CTA ── */}
        <section
          ref={ctaRef}
          className="reveal relative overflow-hidden py-20 sm:py-28 bg-[#720F22]"
        >

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-[family-name:var(--font-editorial)] font-normal text-3xl sm:text-5xl text-white mb-5">
              Una experiencia a tu manera
            </h2>
            <p className="text-white/70 mb-10 max-w-md mx-auto text-base sm:text-lg">
              Elige tus intereses, selecciona una fecha y organiza tu recorrido por La Colonia Tovar.
            </p>
            <Button href="/plan" size="lg" className="!bg-[#F3F0E9] !text-[#30231E] hover:!bg-white">
              Crear mi recorrido →
            </Button>
          </div>
        </section>

        {/* Puente empresarial contextual: VIAJA conserva su conversión y modelo propios. */}
        <section id="para-empresas" aria-labelledby="va-ecosistema-title" className="scroll-mt-20 border-t border-line bg-[#FFFCF8] py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-8 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
            <div>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.20em] text-primary-dark">
                Para empresas, operadores e instituciones
              </p>
              <h2 id="va-ecosistema-title" className="max-w-xl font-[family-name:var(--font-editorial)] text-[clamp(2rem,3.5vw,3.2rem)] font-normal leading-[1.12] text-[#30231E]">
                Recibe nuevas oportunidades de venta. Todo el año.
              </h2>
              <div className="mt-7 max-w-xl border-y border-line py-6">
                <h3 className="font-[family-name:var(--font-editorial)] text-2xl text-[#30231E]">Así genera ingresos una reserva</h3>
                <p className="mt-2 text-sm text-[#51443C]">Ejemplo ilustrativo: un traslado contratado por US$ 100.</p>
                <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[['Cliente paga','US$ 100'],['Prestador recibe','US$ 90'],['VIAJA recibe','US$ 10']].map(([label,value])=><div key={label} className="border-l-2 border-primary-dark pl-3"><dt className="text-xs text-text-muted">{label}</dt><dd className="mt-1 font-[family-name:var(--font-editorial)] text-xl text-primary-dark tabular-nums">{value}</dd></div>)}
                </dl>
                <p className="mt-4 text-sm font-semibold text-[#30231E]">100 reservas similares: US$ 10.000 comercializados; US$ 9.000 para el prestador y US$ 1.000 para VIAJA.</p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">Simulación aritmética, no tarifas, comisiones ni resultados comprometidos. Antes de costes e impuestos; el reparto real se pacta con cada empresa.</p>
              </div>
            </div>
            <div className="max-w-xl lg:pt-10">
              <p className="text-[15px] leading-[1.9] text-[#51443C] sm:text-base">
                Integra tu restaurante, alojamiento, transporte o experiencia a VIAJA, la plataforma comercial de Venezuela Auténtica. Participa en las temporadas de 90 días de VIAJACon Venezuela para atraer demanda y conserva tu canal comercial en VIAJA todo el año, también fuera de las temporadas.
              </p>
              <div className="my-6 grid gap-4 border-y border-line py-5">
                <div id="sello-valor" className="scroll-mt-28"><p className="font-semibold text-primary-dark">Prepara y diferencia tu oferta con Sello Valor</p><p className="mt-1 text-sm text-text-main">Define el precio, la capacidad y lo que incluye. MASTERITY OPS prepara y acompaña la operación; evaluamos identidad patrimonial, tradición, excelencia e inmersión según el alcance. Los servicios complementarios se verifican con criterios adecuados a su función. Solo las ofertas que superen los controles podrán comercializarse.</p></div>
                <div><p className="font-semibold text-primary-dark">Recibe solicitudes de clientes</p><p className="mt-1 text-sm text-text-main">Accede a viajeros, hoteles y grupos MICE (reuniones, congresos e incentivos). VIAJA coordina la cotización y la contratación.</p></div>
                <div><p className="font-semibold text-primary-dark">Genera ingresos por contratación</p><p className="mt-1 text-sm text-text-main">Tu negocio recibe la remuneración del servicio; VIAJA cobra la comisión o tarifa acordada por la intermediación. Confirmación y condiciones de pago antes de contratar.</p></div>
              </div>
              <a href="https://wa.me/573019900983?text=Hola%20Rei%2C%20quiero%20conocer%20las%20condiciones%20para%20comercializar%20mis%20servicios%20en%20VIAJA." target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center bg-primary-dark px-6 text-sm font-semibold text-white hover:bg-primary">Quiero integrar mi empresa ↗</a>
              <a
                href="https://venezuela-autentica.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-0 mt-4 sm:ml-5 inline-flex min-h-12 items-center border-b border-primary-dark text-sm font-semibold text-primary-dark transition hover:text-primary"
              >
                Conocer Venezuela Auténtica <span className="ml-4" aria-hidden="true">↗</span>
              </a>
              <div className="mt-6 border-t border-line pt-5"><p className="text-sm leading-relaxed text-[#51443C]">Descubre las personas, los productos, los oficios y las historias que dan origen a cada experiencia. Un explorador interactivo para disfrutar, aprender y compartir.</p><a href="/descubre-venezuela-autentica" className="mt-3 inline-flex min-h-12 items-center border-b border-primary-dark text-sm font-semibold text-primary-dark hover:text-primary">Descubre a VenezueLAuténtica <span className="ml-3" aria-hidden="true">↗</span></a></div>
            </div>
          </div>
        </section>
      </div>

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
