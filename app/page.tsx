'use client';
import CaptacionSCI from "../components/CaptacionSCI";

import { useState } from 'react';
import Button from '@/components/ui/Button';
import RouteCard from '@/components/RouteCard';
import SearchOverlay from '@/components/SearchOverlay';
import { useScrollReveal } from '@/lib/useScrollReveal';
import { routes } from '@/lib/mock/routes';


export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);

  const routesRef = useScrollReveal<HTMLDivElement>({ staggerChildren: true, staggerDelay: 120 });
  const whyRef = useScrollReveal<HTMLElement>({ staggerChildren: true, staggerDelay: 100 });
  const ctaRef = useScrollReveal<HTMLElement>();

  return (
    <>
      <div className="page-enter">
        {/* Hero editorial | un solo núcleo VIAJA, nodo activo La Colonia Tovar */}
        <section className="relative isolate flex min-h-[610px] h-[82vh] max-h-[850px] items-center overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://commons.wikimedia.org/wiki/Special:FilePath/Colonia%20tovar.JPG')"}} role="img" aria-label="Arquitectura tradicional de La Colonia Tovar y sus montañas" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#20140F]/90 via-[#20140F]/65 to-[#20140F]/10" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 sm:px-10">
            <div className="max-w-[690px]">
              <p className="mb-7 text-xs font-semibold tracking-[0.25em] uppercase text-[#F5E2D7]">VIAJA · Venezuela Auténtica</p>
              <h1 className="font-[family-name:var(--font-editorial)] text-[#FFFAF1] text-[clamp(3.3rem,6.3vw,6.5rem)] leading-[1.03] font-normal tracking-[-0.025em]">
                VIAJA con<br/>La Colonia Tovar
              </h1>
              <p className="mt-8 max-w-[500px] text-base sm:text-xl leading-relaxed text-white/90">
                Sabores de montaña, tradiciones y experiencias para descubrir un territorio a tu propio ritmo.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#rutas" className="inline-flex min-h-12 items-center justify-center bg-[#F3F0E9] px-7 text-sm font-semibold text-[#30231E] transition hover:bg-white">Explorar las rutas <span className="ml-3" aria-hidden="true">↗</span></a>
                <button onClick={() => setSearchOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-white/70 px-7 text-sm font-semibold text-white transition hover:bg-white/10">Buscar experiencias</button>
              </div>
            </div>
          </div>
          <p className="absolute bottom-5 right-6 max-w-[65%] text-right text-[10px] text-white/85">Fotografía: Dal89 · Wikimedia Commons, dominio público · La Colonia Tovar</p>
        </section>

        {/* Selección de nodo sin duplicar plataforma, menú ni planificador */}
        <section aria-label="Destinos VIAJA" className="border-b border-line bg-[#F3F0E9]">
          <div className="mx-auto max-w-7xl px-5 py-6 sm:px-6 sm:py-7 flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-dark">Descubre Aragua</span>
            <a href="#rutas" className="border-b border-primary-dark pb-1 text-sm font-semibold text-[#30231E]">La Colonia Tovar</a>
            <a href="/destinos/costa-araguena" className="pb-1 text-sm text-[#30231E] hover:text-primary">Costa Aragüeña <span aria-hidden="true">↗</span></a>
            <span className="ml-auto text-xs text-text-muted">Una plataforma · Destinos con identidad</span>
          </div>
        </section>

        {/* ── Curated Routes ── */}
        <section id="rutas" className="scroll-mt-20 bg-[#F3F0E9] py-20 sm:py-28">
          <div ref={routesRef} className="reveal max-w-7xl mx-auto px-4 sm:px-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary-dark">La Colonia Tovar · Tres recorridos</p>
            <h2 className="max-w-4xl font-[family-name:var(--font-editorial)] font-normal text-[clamp(2.7rem,4.7vw,4.8rem)] leading-[1.05] text-[#30231E] mb-5">
              La Colonia Tovar, a través de sus sabores
            </h2>
            <p className="text-base text-text-main mb-12 max-w-xl leading-relaxed">
              Tres maneras de acercarse a la identidad y gastronomía de La Colonia. Selecciona una ruta y comienza a explorar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
              {routes.map((route) => (
                <div key={route.id} className="reveal-child">
                  <RouteCard route={route} />
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-7">
              <p className="text-sm text-text-muted">Tres rutas de muestra · Cuatro etapas por recorrido</p>
              <Button href="/explore" variant="secondary">Explorar experiencias</Button>
            </div>
          </div>
        </section>

        {/* Explicación de producto en una sola sección; sin segundo catálogo ni iconos decorativos */}
        <section ref={whyRef} className="reveal border-t border-line bg-[#FFFCF8] py-20 sm:py-28">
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
              <a href="/plan" className="inline-flex min-h-12 items-center border-b border-primary-dark text-sm font-semibold text-primary-dark hover:text-primary">Organizar mi recorrido <span className="ml-3" aria-hidden="true">↗</span></a>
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
              Crear mi plan →
            </Button>
          </div>
        </section>
      </div>

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
