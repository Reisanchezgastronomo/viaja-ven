'use client';

import CommercialTerms from '@/components/CommercialTerms';
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ExperienceCard from '@/components/ExperienceCard';
import FiltersBar from '@/components/FiltersBar';
import FoodDirectory from './FoodDirectory';
import ProgramDirectory from './ProgramDirectory';
import StayDirectory from './StayDirectory';
import TransportDirectory from './TransportDirectory';
import PromotionDirectory from './PromotionDirectory';
import MiceDirectory from './MiceDirectory';
import { experiences } from '@/lib/mock/experiences';
import { routes } from '@/lib/mock/routes';
import { usePlan } from '@/lib/plan-context';

// Exploración libre: conserva los enlaces históricos /explore?route=...
export default function ExplorePage() {
    return (
        <Suspense fallback={<div className="mx-auto max-w-7xl px-6 py-24 text-text-muted">Preparando experiencias…</div>}>
            <LegacyRouteExplore />
        </Suspense>
    );
}

function LegacyRouteExplore() {
    const routeSlug = useSearchParams().get('route');
    const section = useSearchParams().get('seccion');
    if (section === 'comer') return <FoodDirectory />;
    if (section === 'programacion') return <ProgramDirectory />;
    if (section === 'alojamiento') return <StayDirectory />;
    if (section === 'transporte') return <TransportDirectory />;
    if (section === 'ofertas') return <PromotionDirectory />;
    if (section === 'mice') return <MiceDirectory />;
    return <ExploreContent routeSlug={routeSlug} />;
}

// Las páginas /rutas/[slug] reciben el contexto desde el servidor:
// su contenido no espera a que el navegador interprete query strings.
export function ExploreRoute({ routeSlug }: { routeSlug: string }) {
    return <ExploreContent routeSlug={routeSlug} />;
}

function ExploreContent({ routeSlug }: { routeSlug: string | null }) {
    const [activeCategory, setActiveCategory] = useState('all');
    const router = useRouter();
    const { state, dispatch } = usePlan();

    const selectedRoute = routes.find((r) => r.slug === routeSlug);
    // Una ruta acabada no es un borrador pendiente. Volver desde el itinerario
    // finalizado al explorador siempre comienza una selección nueva.
    // En rutas directas, la identidad de la ruta queda fijada y la selección
    // anterior se limpia, incluso al volver con Atrás o recargar el navegador.
    useEffect(() => {
        if (selectedRoute) {
            if (state.selectedRouteSlug !== selectedRoute.slug || state.itinerary) {
                dispatch({
                    type: 'START_ROUTE',
                    payload: { slug: selectedRoute.slug, experienceSlugs: selectedRoute.experienceSlugs },
                });
            }
        } else if (state.itinerary) {
            dispatch({ type: 'CLEAR_PLAN' });
        }
    }, [selectedRoute, state.selectedRouteSlug, state.itinerary, dispatch]);
    const filtered = selectedRoute
        ? selectedRoute.experienceSlugs.map((slug) => experiences.find((e) => e.slug === slug)).filter((e): e is (typeof experiences)[number] => Boolean(e))
        : activeCategory === 'all'
            ? experiences
            : experiences.filter((e) => e.category === activeCategory);

    // Evitar enseñar un plan terminado durante el primer render de regreso.
    const selectedInView = state.itinerary ? [] : selectedRoute
        ? state.selectedExperiences.filter(e => selectedRoute.experienceSlugs.includes(e.slug))
        : state.selectedExperiences;

    const continuarConSeleccion = () => {
        if (selectedInView.length === 0) return;
        if (selectedRoute) {
            planificarRuta();
            return;
        }
        dispatch({ type: 'START_FREE_PLAN' });
        router.push('/plan?source=selection');
    };

    const planificarRuta = () => {
        if (!selectedRoute) return;
        // La elección del visitante inicia un plan nuevo; no mezcla nodos ni rutas anteriores.
        // La misma estructura de tres pasos recibe el tema de la ruta.
        // Las etapas son alternativas, no una selección forzada de las cuatro.
        dispatch({
            type: 'PREPARE_ROUTE_PLAN',
            payload: { slug: selectedRoute.slug, experienceSlugs: selectedRoute.experienceSlugs },
        });
        router.push('/plan?source=route');
    };

    return (
        <div className={`page-enter ${selectedInView.length > 0 ? 'pb-28' : ''}`}>
            {/* Header */}
            <div className="bg-[#F3F0E9] border-b border-line">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
                    <p className="text-xs font-semibold text-primary uppercase tracking-[0.22em] mb-4">
                        {selectedRoute ? 'VIAJA con La Colonia Tovar · Ruta gastronómica' : 'Catálogo · Filtrar por tipo de experiencia'}
                    </p>
                    <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">
                        {selectedRoute ? selectedRoute.title : 'Explorar por categorías'}
                    </h1>
                    <p className="text-base text-text-main max-w-2xl leading-relaxed">
                        {selectedRoute ? selectedRoute.description : 'Las categorías muestran experiencias individuales; no son las rutas gastronómicas. También puedes elegir uno de los tres recorridos preparados.'}
                    </p>
                </div>

                {selectedRoute&&<div className="mx-auto max-w-7xl px-4 sm:px-6 pb-5"><CommercialTerms section="ruta"/></div>}
                {/* La ruta seleccionada mantiene sus paradas; los filtros siguen disponibles en exploración libre. */}
                {selectedRoute ? (
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 pb-7 sm:px-6">
                        <span className="text-sm text-text-muted">{filtered.length} etapas en la ruta de muestra</span>
                        <button onClick={planificarRuta} className="inline-flex min-h-11 items-center bg-primary-dark px-5 text-sm font-semibold text-white transition hover:bg-primary">
                            Planificar esta ruta ↗
                        </button>
                        <Link href="/explore" className="text-sm font-medium text-primary underline underline-offset-4">Explorar por categorías</Link>
                    </div>
                ) : (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-7">
                        <div className="mb-8 border-y border-line py-6">
                            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Rutas gastronómicas · Recorridos preparados</p>
                            <p className="mt-2 text-sm text-text-muted">Elige una ruta para ver todas sus experiencias; una misma experiencia puede formar parte de distintos recorridos.</p>
                            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                                {routes.map(route => (
                                    <Link
                                        key={route.slug}
                                        href={`/rutas/${route.slug}`}
                                        onClick={() => dispatch({
                                            type: 'START_ROUTE',
                                            payload: { slug: route.slug, experienceSlugs: route.experienceSlugs },
                                        })}
                                        className="flex min-h-14 items-center justify-between gap-3 border border-[#C9BEB3] bg-[#FFFCF8] px-4 py-3 text-sm font-semibold text-[#30231E] hover:border-primary-dark focus-visible:outline-2 focus-visible:outline-primary-dark"
                                    >
                                        <span>{route.title}</span>
                                        <span className="shrink-0 text-xs font-normal text-text-muted">{route.experienceSlugs.length} experiencias ↗</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Explorar por categorías · Experiencias individuales</p>
                        <p className="mb-4 text-sm text-text-muted">Estos filtros permiten encontrar productos y actividades; no representan rutas completas.</p>
                        <FiltersBar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
                    </div>
                )}
            </div>

            {/* Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
                {filtered.length > 0 ? (
                    <div
                        key={selectedRoute?.slug || activeCategory}
                        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
                    >
                        {filtered.map((exp) => (
                            <div key={exp.id}>
                                <ExperienceCard experience={exp} />
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Empty state */
                    <div className="text-center py-24">
                        <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-primary/5 to-accent-hot/5 flex items-center justify-center">
                            <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
                                <path d="M12 3a9 9 0 110 18 9 9 0 010-18zM22 22l-4-4" stroke="#98A2B3" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                        </div>
                        <h3 className="font-heading font-semibold text-lg text-[#1D2939] mb-2">
                            No encontramos experiencias
                        </h3>
                        <p className="text-sm text-text-muted max-w-sm mx-auto">
                            Intenta con otra categoría para descubrir más opciones.
                        </p>
                    </div>
                )}
            </div>

            {/* Una única acción de salida, visible después de añadir cualquier experiencia. */}
            {selectedInView.length > 0 && (
                <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DCD2C8] bg-[#FFFCF8]/95 px-4 py-3 shadow-[0_-8px_24px_rgba(48,35,30,0.08)] backdrop-blur-sm sm:px-6" role="region" aria-label="Selección para mi recorrido">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
                        <p className="text-sm font-medium text-[#30231E]">
                            <strong className="text-[#720F22]">{selectedInView.length}</strong>
                            {' '}{selectedInView.length === 1 ? 'experiencia elegida' : 'experiencias elegidas'}
                        </p>
                        <button
                            type="button"
                            onClick={continuarConSeleccion}
                            className="inline-flex min-h-12 items-center justify-center bg-[#720F22] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#8A1528] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#720F22]"
                        >
                            Continuar al planificador <span aria-hidden="true" className="ml-3">↗</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
