'use client';
import CaptacionSCI from "../components/CaptacionSCI";

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Image from 'next/image';
import RouteCard from '@/components/RouteCard';
import SearchOverlay from '@/components/SearchOverlay';
import { useScrollReveal } from '@/lib/useScrollReveal';
import { routes } from '@/lib/mock/routes';


export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);

  const whyRef = useScrollReveal<HTMLElement>({ staggerChildren: true, staggerDelay: 100 });
  const ctaRef = useScrollReveal<HTMLElement>();

  return (
    <>
      <div className="page-enter">
        {/* Hero editorial | conserva el explorador, cambia la presencia gráfica */}
        <section className="bg-[#F3F0E9]">
          <div className="mx-auto grid min-h-[630px] max-w-[1720px] grid-cols-1 lg:min-h-[780px] lg:grid-cols-[45%_55%]">
            <div className="relative z-10 flex items-center px-6 pb-16 pt-32 sm:px-12 lg:py-36 lg:pl-[max(3rem,calc((100vw-1280px)/2))] lg:pr-10">
              <div className="max-w-[650px]">
                <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary-dark">Turismo gastronómico · Venezuela Auténtica</p>
                <h1 className="font-[family-name:var(--font-editorial)] text-[#30231E] text-[clamp(3.3rem,5.4vw,6rem)] font-normal leading-[1.04] tracking-[-0.035em]">
                  VIAJA con<br />La Colonia Tovar
                </h1>
                <p className="mt-8 max-w-[485px] font-[family-name:var(--font-editorial)] text-[clamp(1.45rem,2vw,1.9rem)] leading-[1.32] text-[#392C26]">
                  Un territorio que se descubre a través de sus sabores.
                </p>
                <p className="mt-5 max-w-[490px] text-[15px] leading-[1.85] text-[#51443C] sm:text-base">
                  Explora una propuesta de rutas gastronómicas que reúne Café + Bakery, cocina tradicional coloniera y experiencias conectadas con los oficios y la identidad local.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a href="#rutas" className="inline-flex min-h-12 items-center justify-center bg-[#720F22] px-7 text-sm font-semibold text-white transition hover:bg-[#8A1528]">Descubrir las rutas <span className="ml-3" aria-hidden="true">↗</span></a>
                  <button onClick={() => setSearchOpen(true)} className="inline-flex min-h-12 items-center border-b border-[#720F22] text-sm font-semibold text-[#720F22] hover:text-[#A52E25]">Buscar experiencias</button>
                </div>
                <p className="mt-14 text-[11px] uppercase tracking-[0.18em] text-[#6D6058]">Experiencias · Rutas · Identidad · Negocio</p>
              </div>
            </div>
            <div className="relative min-h-[360px] overflow-hidden bg-[#B5A69A] sm:min-h-[500px] lg:min-h-[780px]">
              <Image
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Colonia%20Tovar%2C%20estado%20Aragua%2C%20Venezuela.jpg"
                alt="Paisaje de montaña y chalets tradicionales de La Colonia Tovar, Aragua, Venezuela"
                fill
                unoptimized
                priority
                sizes="(max-width: 1023px) 100vw, 55vw"
                className="object-cover object-center"
              />
              <div className="absolute bottom-0 inset-x-0 bg-[#251A13]/55 px-5 py-3 text-xs text-white sm:px-8">
                La Colonia Tovar · Aragua
              </div>
            </div>
          </div>
        </section>

        {/* Navegación interna: no son plataformas distintas ni catálogos repetidos */}
        <nav aria-label="Destinos VIAJA" className="border-b border-line bg-[#FFFCF8]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-9 gap-y-4 px-6 py-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.20em] text-primary-dark">Descubre Aragua</span>
            <a href="#rutas" className="border-b border-primary-dark pb-1 text-sm font-semibold text-[#30231E]">La Colonia Tovar</a>
            <a href="#costa" className="pb-1 text-sm font-semibold text-[#30231E] hover:text-primary-dark">Costa Aragüeña ↗</a>
            <span className="ml-auto text-xs text-text-muted">Un VIAJA · Diferentes territorios</span>
          </div>
        </nav>

        {/* ── Curated Routes ── */}
        <section id="rutas" className="scroll-mt-20 bg-[#F3F0E9] py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary-dark">Rutas gastronómicas · La Colonia Tovar</p>
            <h2 className="max-w-4xl font-[family-name:var(--font-editorial)] font-normal text-[clamp(2.7rem,4.7vw,4.8rem)] leading-[1.05] text-[#30231E] mb-5">
              La Colonia Tovar, a través de sus sabores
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

        {/* Costa Aragüeña visible en la portada del MISMO demostrador; concepto, no catálogo paralelo */}
        <section id="costa" className="scroll-mt-20 bg-[#FFFCF8] py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[52%_48%] lg:gap-16">
            <div className="relative min-h-[385px] overflow-hidden bg-[#C5C5B4] sm:min-h-[530px]">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Bah%C3%ADa_de_Cata%2C_Costas_de_Aragua.jpg/1920px-Bah%C3%ADa_de_Cata%2C_Costas_de_Aragua.jpg"
                alt="Vista panorámica de Bahía de Cata, en la Costa Aragüeña, Venezuela"
                fill
                unoptimized
                sizes="(max-width: 1023px) 100vw, 52vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-[#251A13]/55 px-5 py-3 text-xs text-white">
                Bahía de Cata · Costa Aragüeña
              </div>
            </div>
            <div className="max-w-[490px] lg:py-10">
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-dark">Próxima mirada · Costa Aragüeña</p>
              <h2 className="font-[family-name:var(--font-editorial)] text-[clamp(2.9rem,4.6vw,5.2rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#30231E]">
                Del paisaje de montaña al sabor del mar.
              </h2>
              <p className="mt-7 text-base leading-[1.9] text-[#51443C]">
                Cacao, cocina costera, oficios y tradiciones. Una segunda identidad territorial que VIAJA comienza a explorar con las mismas herramientas, sin perder lo propio de cada destino.
              </p>
              <a href="/destinos/costa-araguena" className="mt-9 inline-flex min-h-12 items-center border-b border-primary-dark text-sm font-semibold text-primary-dark hover:text-primary">
                Descubrir Costa Aragüeña <span className="ml-4" aria-hidden="true">↗</span>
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
                Cada ruta, una manera de acercarse al territorio.
              </h2>
            </div>
            <div className="max-w-lg space-y-6 pt-2 text-[15px] leading-[1.9] text-text-main sm:pt-12">
              <p>Elige la experiencia que despierta tu curiosidad, explora sus etapas y prepara un recorrido a tu ritmo.</p>
              <p>VIAJA reúne las rutas y herramientas de planificación en un mismo lugar, respetando la identidad gastronómica de cada destino.</p>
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
        <section aria-labelledby="va-ecosistema-title" className="border-t border-line bg-[#FFFCF8] py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-8 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
            <div>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.20em] text-primary-dark">
                Para empresas, operadores e instituciones
              </p>
              <h2 id="va-ecosistema-title" className="max-w-xl font-[family-name:var(--font-editorial)] text-[clamp(2rem,3.5vw,3.2rem)] font-normal leading-[1.12] text-[#30231E]">
                Detrás de cada experiencia hay un territorio con potencial.
              </h2>
            </div>
            <div className="max-w-xl lg:pt-10">
              <p className="text-[15px] leading-[1.9] text-[#51443C] sm:text-base">
                VIAJA conecta destinos, experiencias y visitantes, con una propuesta de valor propia. También es una aplicación de Venezuela Auténtica: transformamos el potencial gastronómico de los territorios en proyectos y oportunidades de desarrollo económico para impulsar la industria del turismo gastronómico en Venezuela.
              </p>
              <a
                href="https://venezuela-autentica.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-12 items-center border-b border-primary-dark text-sm font-semibold text-primary-dark transition hover:text-primary"
              >
                Conocer Venezuela Auténtica <span className="ml-4" aria-hidden="true">↗</span>
              </a>
              <div className="mt-8 border-t border-line pt-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.20em] text-primary-dark">Producto digital · Explorador interactivo</p>
                <h3 className="font-[family-name:var(--font-editorial)] text-2xl font-normal leading-tight text-[#30231E]">Descubre a VenezueLAuténtica.</h3>
                <p className="mt-3 text-sm font-medium text-[#30231E]">Turismo gastronómico. Una industria, un país de oportunidades.</p>
                <p className="mt-3 text-sm leading-relaxed text-[#51443C]">Descubre las personas, los productos, los oficios y las historias que dan origen a cada experiencia. Un explorador interactivo para disfrutar, aprender y compartir.</p>
                <a href="/descubre-venezuela-autentica" className="mt-5 inline-flex min-h-12 max-w-full items-center justify-center bg-[#720F22] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#8A1528] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#720F22]">Abrir el explorador interactivo <span className="ml-3" aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
