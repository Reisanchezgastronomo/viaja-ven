'use client';

import { Suspense, useState, useCallback, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Stepper from '@/components/ui/Stepper';
import Toast from '@/components/ui/Toast';
import ConfirmationModal from '@/components/ConfirmationModal';
import ItineraryTimeline from '@/components/ItineraryTimeline';
import RouteCard from '@/components/RouteCard';
import { usePlan } from '@/lib/plan-context';
import { generateItinerary } from '@/lib/mock/recommend';
import { shiftCalendarMonth, isPreviousMonthDisabled, isCalendarDateInPast } from '@/lib/calendar';
import { routes } from '@/lib/mock/routes';
import { experiences } from '@/lib/mock/experiences';
import type { Category, TimeOfDay, PriceTier, Pace } from '@/lib/types';

const stepLabels = ['Experiencias', 'Fecha, horario y personas', 'Preferencias de sugerencia'];

const timeChips: { value: TimeOfDay; label: string; subLabel: string; icon: string }[] = [
    { value: 'mañana', label: '08:00 AM', subLabel: 'Mañana', icon: '🌅' },
    { value: 'mediodía', label: '11:00 AM', subLabel: 'Mediodía', icon: '☀️' },
    { value: 'tarde', label: '02:00 PM', subLabel: 'Tarde', icon: '🌇' },
];

const interestOptions: { value: Category; label: string; icon: string }[] = [
    { value: 'café y postres', label: 'Café, pan y dulces', icon: '☕' },
    { value: 'comida típica', label: 'Comida típica', icon: '🍽️' },
    { value: 'cerveza artesanal', label: 'Cerveza artesanal', icon: '🍺' },
    { value: 'paseos cortos', label: 'Paseos cortos', icon: '🚶' },
    { value: 'familiar', label: 'Mercado local', icon: '👨‍👩‍👧' },
    { value: 'alemana', label: 'Comida alemana', icon: '🥨' },
];

const budgetOptions: { value: PriceTier; label: string; icon: string }[] = [
    { value: 'económico', label: 'Económico', icon: '$' },
    { value: 'medio', label: 'Medio', icon: '$$' },
    { value: 'premium', label: 'Premium', icon: '$$$' },
];

const paceOptions: { value: Pace; label: string; description: string; icon: string }[] = [
    { value: 'relajado', label: 'Relajado', description: 'Sin apuros. Disfrutar con calma.', icon: '🐌' },
    { value: 'balanceado', label: 'Balanceado', description: 'Un buen mix de actividad y descanso.', icon: '⚖️' },
    { value: 'intenso', label: 'Intenso', description: 'Aprovecha cada momento del día.', icon: '⚡' },
];

const CONFETTI_COLORS = ['#F3F0E9', '#720F22', '#A52E25'];

function Confetti() {
    const [pieces, setPieces] = useState<{ id: number; x: number; color: string; delay: number; rotate: number }[]>([]);

    useEffect(() => {
        const newPieces = Array.from({ length: 30 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
            delay: Math.random() * 0.5,
            rotate: Math.random() * 360,
        }));
        const startTimer = setTimeout(() => setPieces(newPieces), 0);
        const timer = setTimeout(() => setPieces([]), 2000);
        return () => { clearTimeout(startTimer); clearTimeout(timer); };
    }, []);

    return (
        <>
            {pieces.map((p) => (
                <div
                    key={p.id}
                    className="confetti-piece"
                    style={{
                        left: `${p.x}%`,
                        top: '-10px',
                        backgroundColor: p.color,
                        animationDelay: `${p.delay}s`,
                        transform: `rotate(${p.rotate}deg)`,
                    }}
                />
            ))}
        </>
    );
}

export default function PlanPage() {
    return <Suspense fallback={<div className="mx-auto max-w-4xl px-6 py-24 text-text-muted">Preparando tu recorrido…</div>}><PlanFlow /></Suspense>;
}

function PlanFlow() {
    const router = useRouter();
    const source = useSearchParams().get('source');
    const { state, dispatch } = usePlan();
    const [step, setStep] = useState(() =>
        (source === 'route' || source === 'selection') && state.selectedExperiences.length > 0 ? 2 : 1
    );
    const [showModal, setShowModal] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);
    const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
    const stepContainerRef = useRef<HTMLDivElement>(null);

    const { selections } = state;
    const selectedRoute = routes.find(r => r.slug === state.selectedRouteSlug);
    const routeAlternatives = selectedRoute
        ? selectedRoute.experienceSlugs.map(slug => experiences.find(e => e.slug === slug))
            .filter((experience): experience is (typeof experiences)[number] => Boolean(experience))
        : [];


    // Date picker
    const [selectedMonth, setSelectedMonth] = useState(() => {
        const d = new Date();
        return { year: d.getFullYear(), month: d.getMonth() };
    });

    const getDaysInMonth = (year: number, month: number) =>
        new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year: number, month: number) =>
        new Date(year, month, 1).getDay();

    const daysInMonth = getDaysInMonth(selectedMonth.year, selectedMonth.month);
    const firstDay = getFirstDayOfMonth(selectedMonth.year, selectedMonth.month);
    const monthName = new Date(selectedMonth.year, selectedMonth.month).toLocaleDateString('es', { month: 'long', year: 'numeric' });

    const handleDateSelect = (day: number) => {
        const dateStr = `${selectedMonth.year}-${String(selectedMonth.month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        dispatch({ type: 'SET_DATE', payload: dateStr });
    };

    const goToStep = (newStep: number) => {
        setSlideDirection(newStep > step ? 'right' : 'left');
        setStep(newStep);
    };

    const handleGenerateItinerary = useCallback(() => {
        const itinerary = generateItinerary(selections, state.selectedExperiences, state.selectedRouteSlug);
        dispatch({ type: 'SET_ITINERARY', payload: itinerary });
        setShowResult(true);
        setShowConfetti(true);
        setShowToast(true);
        setTimeout(() => setShowConfetti(false), 2500);
    }, [selections, state.selectedExperiences, state.selectedRouteSlug, dispatch]);

    const canProceedExperiences = selectedRoute
        ? state.selectedExperiences.some(e => selectedRoute.experienceSlugs.includes(e.slug))
        : state.selectedExperiences.length > 0 || selections.interests.length > 0;
    const canProceedVisit = !!selections.date && !!selections.timeOfDay && selections.groupSize > 0;
    const needsRecommendationOptions = !selectedRoute && state.selectedExperiences.length === 0;
    const canProceedStep3 = !!selections.budget && !!selections.pace;

    const todayDate = new Date();

    const slideClass = slideDirection === 'right'
        ? 'animate-[slideRight_350ms_cubic-bezier(0.22,1,0.36,1)]'
        : 'animate-[slideLeft_350ms_cubic-bezier(0.22,1,0.36,1)]';

    const isNewVisit = source !== 'route' && source !== 'selection' && source !== 'edit';
    if (isNewVisit) {
        return (
            <div className="page-enter bg-[#FFFCF8]">
                <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">VIAJA · La Colonia Tovar</p>
                    <h1 className="mt-4 font-[family-name:var(--font-editorial)] text-[clamp(2.6rem,5vw,4.8rem)] leading-[1.07] text-[#30231E]">Crear mi recorrido</h1>
                    <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#51443C]">Primero elige qué descubrir. Después organiza la fecha, la hora y las personas. Dos maneras de comenzar, un solo planificador.</p>
                    <section className="mt-12">
                        <h2 className="font-[family-name:var(--font-editorial)] text-2xl text-[#30231E]">Elegir una ruta gastronómica</h2>
                        <p className="mb-6 mt-2 text-sm text-text-muted">Tres recorridos preparados. Elige uno y selecciona sus experiencias.</p>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                            {routes.map((route, index) => <RouteCard key={route.slug} route={route} index={index} />)}
                        </div>
                    </section>
                    <section className="mt-12 border-t border-line pt-9">
                        <h2 className="font-[family-name:var(--font-editorial)] text-2xl text-[#30231E]">Crear mi propio recorrido</h2>
                        <p className="mb-6 mt-2 max-w-2xl text-sm leading-[1.8] text-text-muted">Explora el catálogo y combina experiencias de distintas categorías a tu manera.</p>
                        <Button href="/explore" size="lg" variant="secondary">Explorar y elegir experiencias ↗</Button>
                    </section>
                    <p className="mt-12 border-t border-line pt-5 text-xs leading-[1.8] text-text-muted">Demostrador editorial: los precios y la disponibilidad requieren validación.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page-enter">
            {showConfetti && <Confetti />}

            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    {step > 1 && !showResult && (
                        <button
                            onClick={() => goToStep(step - 1)}
                            className="p-2 rounded-lg text-text-main hover:bg-surface transition cursor-pointer"
                            aria-label="Paso anterior"
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M12.5 15L7.5 10l5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    )}
                    <h1 className="font-heading font-semibold text-lg text-[#30231E] flex-1 text-center">
                        {showResult ? (selectedRoute ? `Tu plan · ${selectedRoute.title}` : 'Tu plan sugerido') : (selectedRoute ? `Planificador · ${selectedRoute.title}` : 'Planificador · La Colonia Tovar')}
                    </h1>
                    <div className="w-10" />
                </div>

                {!showResult && (
                    <Stepper currentStep={step} totalSteps={needsRecommendationOptions ? 3 : 2} labels={stepLabels.slice(0, needsRecommendationOptions ? 3 : 2)} />
                )}

                {/* ── Step 1: Experiences & interests ── */}
                {step === 1 && !showResult && (
                    <div key="step-1" className={`mt-8 ${slideClass}`}>
                        <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#30231E] mb-2">
                            {selectedRoute ? `Personaliza ${selectedRoute.title}` : 'Elige tus experiencias'}
                        </h2>
                        <p className="text-sm text-text-muted mb-8">
                            {selectedRoute
                                ? 'Elige las experiencias de esta ruta que quieres incluir en tu recorrido.'
                                : state.selectedExperiences.length > 0
                                    ? 'Estas son las experiencias que seleccionaste. Después elegirás cuándo visitarlas.'
                                    : 'Elige tus intereses para recibir sugerencias o explora el catálogo para elegir experiencias.'}
                        </p>

                        {/* El tema de la ruta determina las opciones del segundo paso. */}
                        {selectedRoute ? (
                            <div>
                                <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-dark">Experiencias de esta ruta</p>
                                        <p className="mt-2 text-xs leading-relaxed text-text-muted">
                                            Alternativas gastronómicas de referencia, preparadas para incorporar establecimientos participantes.
                                        </p>
                                    </div>
                                    <span className="text-xs text-text-muted">
                                        {state.selectedExperiences.filter(e => selectedRoute.experienceSlugs.includes(e.slug)).length} elegidas
                                    </span>
                                </div>
                                <div className="grid gap-4" role="group" aria-label={`Alternativas de ${selectedRoute.title}`}>
                                    {routeAlternatives.map(exp => {
                                        const checked = state.selectedExperiences.some(e => e.id === exp.id);
                                        return (
                                            <button
                                                type="button"
                                                key={exp.id}
                                                aria-pressed={checked}
                                                aria-label={`${checked ? 'Quitar' : 'Seleccionar'} ${exp.title}`}
                                                onClick={() => dispatch(checked
                                                    ? { type: 'REMOVE_EXPERIENCE', payload: exp.id }
                                                    : { type: 'ADD_EXPERIENCE', payload: exp })}
                                                className={`group flex min-w-0 items-stretch overflow-hidden border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark ${checked
                                                    ? 'border-primary-dark bg-[#F3F0E9]'
                                                    : 'border-line bg-[#FFFCF8] hover:border-primary-soft'}`}
                                            >
                                                <div className="relative w-28 shrink-0 overflow-hidden bg-[#DED6CD] sm:w-40">
                                                    <Image
                                                        src={exp.imageUrl}
                                                        alt={exp.title}
                                                        fill
                                                        sizes="(max-width: 639px) 112px, 160px"
                                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none"
                                                    />
                                                </div>
                                                <span className="flex min-w-0 flex-1 flex-col gap-2 px-3 py-4 sm:px-4">
                                                    <span className="font-[family-name:var(--font-editorial)] text-[clamp(1.2rem,2vw,1.55rem)] leading-[1.18] text-[#30231E]">
                                                        {exp.title}
                                                    </span>
                                                    <span className="line-clamp-3 text-xs leading-[1.6] text-[#6D6058] sm:text-sm">
                                                        {exp.shortDescription}
                                                    </span>
                                                    <span className={`mt-auto inline-flex items-center gap-2 pt-1 text-xs font-semibold ${checked ? 'text-primary-dark' : 'text-[#6D6058]'}`}>
                                                        <span aria-hidden="true" className={`inline-flex h-5 w-5 shrink-0 items-center justify-center border ${checked
                                                            ? 'border-primary-dark bg-primary-dark text-white'
                                                            : 'border-[#A99B8E]'}`}>
                                                            {checked ? '✓' : ''}
                                                        </span>
                                                        {checked ? 'Seleccionada' : 'Añadir al recorrido'}
                                                    </span>
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                                {state.selectedExperiences.filter(e => selectedRoute.experienceSlugs.includes(e.slug)).length === 0 && (
                                    <p className="mt-4 text-xs text-text-muted">Selecciona al menos una experiencia para continuar.</p>
                                )}
                            </div>
                        ) : state.selectedExperiences.length > 0 ? (
                            <div>
                                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-dark">Tu selección</p>
                                    <Link href="/explore" className="text-sm font-semibold text-primary-dark underline underline-offset-4">Volver a experiencias</Link>
                                </div>
                                <div className="grid gap-4" role="group" aria-label="Experiencias seleccionadas para mi plan">
                                    {state.selectedExperiences.map(exp => (
                                        <div key={exp.id} className="flex min-w-0 items-stretch overflow-hidden border border-line bg-[#FFFCF8]">
                                            <div className="relative w-28 shrink-0 bg-[#DED6CD] sm:w-40">
                                                <Image
                                                    src={exp.imageUrl}
                                                    alt={exp.title}
                                                    fill
                                                    sizes="(max-width: 639px) 112px, 160px"
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex min-w-0 flex-1 flex-col gap-2 px-3 py-4 sm:px-4">
                                                <span className="font-[family-name:var(--font-editorial)] text-[clamp(1.2rem,2vw,1.55rem)] leading-[1.18] text-[#30231E]">{exp.title}</span>
                                                <span className="line-clamp-2 text-xs leading-[1.6] text-[#6D6058] sm:text-sm">{exp.shortDescription}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => dispatch({ type: 'REMOVE_EXPERIENCE', payload: exp.id })}
                                                    className="mt-auto self-start pt-1 text-xs font-semibold text-primary-dark underline underline-offset-4"
                                                    aria-label={`Quitar ${exp.title} del plan`}
                                                >Quitar de mi plan</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <p className="mt-4 text-sm text-[#6D6058]">Sólo aparecerán estas experiencias en tu itinerario.</p>
                            </div>
                        ) : (
                            <div>
                                <p className="mb-2 text-sm font-medium text-[#30231E]">Intereses</p>
                                <p className="mb-4 text-xs text-text-muted">Selecciona al menos uno para personalizar tu ruta.</p>
                                <div className="grid grid-cols-2 gap-3">
                                    {interestOptions.map(opt => {
                                        const isSelected = selections.interests.includes(opt.value);
                                        return (
                                            <button
                                                type="button"
                                                key={opt.value}
                                                aria-pressed={isSelected}
                                                onClick={() => dispatch({ type: 'TOGGLE_INTEREST', payload: opt.value })}
                                                className={`flex min-h-12 items-center gap-3 border p-4 text-left transition-colors ${isSelected
                                                    ? 'border-primary-dark bg-[#F3F0E9]'
                                                    : 'border-line hover:border-primary-soft'}`}
                                            >
                                                <span className={`text-sm font-medium ${isSelected ? 'text-primary-dark' : 'text-text-main'}`}>{opt.label}</span>
                                                {isSelected && <span aria-hidden="true" className="ml-auto text-primary-dark">✓</span>}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <div className="mt-8 flex gap-3">
                            <Button onClick={() => router.push(selectedRoute ? `/rutas/${selectedRoute.slug}` : '/explore')} variant="secondary" className="flex-1">
                                ← Volver a explorar
                            </Button>
                            <Button
                                onClick={() => goToStep(2)}
                                disabled={!canProceedExperiences}
                                className="flex-1"
                            >
                                Continuar →
                            </Button>
                        </div>
                    </div>
                )}

                {/* ── Step 2: Date, time & group ── */}
                {step === 2 && !showResult && (
                    <div ref={stepContainerRef} key="step-2" className={`mt-8 ${slideClass}`}>
                        <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#30231E] mb-2">
                            ¿Cuándo planeas tu visita?
                        </h2>
                        <p className="text-sm text-text-muted mb-8">
                            Selecciona el día y el momento en el que quieres disfrutar tu visita.
                        </p>

                        {/* Calendar */}
                        <div className="bg-white border border-line rounded-md p-5 mb-6">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <p className="font-medium text-sm capitalize text-[#30231E]">{monthName}</p>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        aria-label="Mes anterior"
                                        title="Mes anterior"
                                        disabled={isPreviousMonthDisabled(selectedMonth, todayDate)}
                                        onClick={() => setSelectedMonth(current => shiftCalendarMonth(current, -1))}
                                        className="flex h-9 w-9 items-center justify-center border border-line text-[#30231E] hover:border-primary-dark disabled:cursor-not-allowed disabled:opacity-30"
                                    >‹</button>
                                    <button
                                        type="button"
                                        aria-label="Mes siguiente"
                                        title="Mes siguiente"
                                        onClick={() => setSelectedMonth(current => shiftCalendarMonth(current, 1))}
                                        className="flex h-9 w-9 items-center justify-center border border-line text-[#30231E] hover:border-primary-dark"
                                    >›</button>
                                </div>
                            </div>
                            <div className="grid grid-cols-7 gap-1 text-center text-xs text-text-muted mb-2">
                                {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'].map((d) => (
                                    <span key={d} className="py-1 font-medium">{d}</span>
                                ))}
                            </div>
                            <div className="grid grid-cols-7 gap-1">
                                {Array.from({ length: firstDay }).map((_, i) => (
                                    <div key={`empty-${i}`} />
                                ))}
                                {Array.from({ length: daysInMonth }).map((_, i) => {
                                    const day = i + 1;
                                    const dateStr = `${selectedMonth.year}-${String(selectedMonth.month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                                    const isSelected = selections.date === dateStr;
                                    const isPast = isCalendarDateInPast(selectedMonth.year, selectedMonth.month, day, todayDate);
                                    const isToday = selectedMonth.year === todayDate.getFullYear()
                                        && selectedMonth.month === todayDate.getMonth()
                                        && day === todayDate.getDate();
                                    return (
                                        <button
                                            key={day}
                                            onClick={() => !isPast && handleDateSelect(day)}
                                            disabled={isPast}
                                            className={`aspect-square rounded-sm text-sm font-medium transition-all duration-200 cursor-pointer relative ${isSelected
                                                ? 'bg-primary text-white shadow-md shadow-primary/25 scale-105'
                                                : isPast
                                                    ? 'text-text-muted/40 cursor-not-allowed'
                                                    : isToday
                                                        ? 'text-primary font-bold ring-1 ring-primary/30'
                                                        : 'text-text-main hover:bg-primary-soft/10'
                                                }`}
                                        >
                                            {day}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Time of day */}
                        <div>
                            <p className="font-medium text-sm text-[#30231E] mb-3">Hora de inicio</p>
                            <div className="grid grid-cols-3 gap-3">
                                {timeChips.map((t) => {
                                    const isSelected = selections.timeOfDay === t.value;
                                    return (
                                        <button
                                            key={t.value}
                                            onClick={() => dispatch({ type: 'SET_TIME_OF_DAY', payload: t.value })}
                                            className={`p-4 rounded-sm border text-center transition-all duration-200 cursor-pointer ${isSelected
                                                ? 'border-primary bg-primary-soft/10 text-primary shadow-sm shadow-primary/10'
                                                : 'border-line text-text-main hover:border-primary-soft'
                                                }`}
                                        >
                                            <p className="text-lg mb-1"></p>
                                            <p className="font-medium text-sm">{t.label}</p>
                                            <p className="text-xs text-text-muted">{t.subLabel}</p>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Group size */}
                        <div className="mb-8">
                            <p className="font-medium text-sm text-[#30231E] mb-3">¿Cuántas personas?</p>
                            <div className="flex items-center gap-5">
                                <button
                                    onClick={() =>
                                        selections.groupSize > 1 &&
                                        dispatch({ type: 'SET_GROUP_SIZE', payload: selections.groupSize - 1 })
                                    }
                                    className="w-12 h-12 rounded-sm border border-line flex items-center justify-center text-text-main hover:border-primary-soft hover:bg-primary-soft/5 transition cursor-pointer text-lg"
                                    aria-label="Reducir personas"
                                >
                                    −
                                </button>
                                <span className="font-heading font-bold text-3xl text-[#30231E] w-12 text-center tabular-nums">
                                    {selections.groupSize}
                                </span>
                                <button
                                    onClick={() =>
                                        dispatch({ type: 'SET_GROUP_SIZE', payload: selections.groupSize + 1 })
                                    }
                                    className="w-12 h-12 rounded-sm border border-line flex items-center justify-center text-text-main hover:border-primary-soft hover:bg-primary-soft/5 transition cursor-pointer text-lg"
                                    aria-label="Añadir personas"
                                >
                                    +
                                </button>
                            </div>
                        </div>


                        <div className="mt-8">
                            <Button onClick={() => needsRecommendationOptions ? goToStep(3) : handleGenerateItinerary()}
                                disabled={!canProceedVisit} fullWidth size="lg">
                                {needsRecommendationOptions ? 'Continuar con preferencias →' : 'Generar mi itinerario →'}
                            </Button>
                        </div>
                    </div>
                )}

                {/* ── Step 3: Budget & Pace ── */}
                {step === 3 && needsRecommendationOptions && !showResult && (
                    <div key="step-3" className={`mt-8 ${slideClass}`}>
                        <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#30231E] mb-2">
                            Define el ritmo de tu día
                        </h2>
                        <p className="text-sm text-text-muted mb-8">
                            Estas preferencias ajustan sugerencias automáticas; no son precios reales.
                        </p>

                        {/* Budget */}
                        <div className="mb-8">
                            <p className="font-medium text-sm text-[#30231E] mb-3">
                                Nivel de gasto orientativo
                            </p>
                            <div className="grid grid-cols-3 gap-3">
                                {budgetOptions.map((opt) => {
                                    const isSelected = selections.budget === opt.value;
                                    return (
                                        <button
                                            key={opt.value}
                                            onClick={() =>
                                                dispatch({ type: 'SET_BUDGET', payload: opt.value })
                                            }
                                            className={`p-4 rounded-sm border text-center transition-all duration-200 cursor-pointer ${isSelected
                                                ? 'border-primary bg-primary-soft/10 shadow-sm shadow-primary/10'
                                                : 'border-line hover:border-primary-soft'
                                                }`}
                                        >
                                            <p className="font-heading font-bold text-lg mb-0.5">{opt.icon}</p>
                                            <p className={`text-xs font-medium ${isSelected ? 'text-primary' : 'text-text-muted'}`}>
                                                {opt.label}
                                            </p>
                                        </button>
                                    );
                                })}
                            </div>
                            <p className="text-xs text-text-muted mt-2">
                                Filtro de sugerencias, no cotización ni precio comprobado.
                            </p>
                        </div>

                        {/* Pace */}
                        <div>
                            <p className="font-medium text-sm text-[#30231E] mb-3">Ritmo de descubrimiento</p>
                            <div className="space-y-3">
                                {paceOptions.map((opt) => {
                                    const isSelected = selections.pace === opt.value;
                                    return (
                                        <button
                                            key={opt.value}
                                            onClick={() =>
                                                dispatch({ type: 'SET_PACE', payload: opt.value })
                                            }
                                            className={`w-full flex items-center gap-4 p-4 rounded-sm border text-left transition-all duration-200 cursor-pointer ${isSelected
                                                ? 'border-primary bg-primary-soft/10 shadow-sm shadow-primary/10'
                                                : 'border-line hover:border-primary-soft'
                                                }`}
                                        >
                                            <span className="text-xl">{opt.icon}</span>
                                            <div className="flex-1">
                                                <p className={`font-medium text-sm ${isSelected ? 'text-primary' : 'text-text-main'}`}>
                                                    {opt.label}
                                                </p>
                                                <p className="text-xs text-text-muted">{opt.description}</p>
                                            </div>
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${isSelected ? 'border-primary' : 'border-line'
                                                }`}>
                                                {isSelected && (
                                                    <div className="w-2.5 h-2.5 rounded-full bg-primary animate-[countPop_0.3s_ease-out]" />
                                                )}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <Button onClick={() => goToStep(2)} variant="secondary" className="flex-1">
                                ← Atrás
                            </Button>
                            <Button
                                onClick={handleGenerateItinerary}
                                disabled={!canProceedStep3}
                                className="flex-1 "
                            >
                                Generar mi itinerario
                            </Button>
                        </div>
                    </div>
                )}

                {/* ── Result ── */}
                {showResult && state.itinerary && (
                    <div className="mt-6 animate-[pageIn_500ms_cubic-bezier(0.22,1,0.36,1)]">
                        <p className="text-sm text-text-muted mb-6">
                            {selectedRoute ? `Estas son las experiencias elegidas para ${selectedRoute.title}.` : 'Este recorrido reúne experiencias según tus intereses.'}
                        </p>

                        {/* Summary bar */}
                        <div className="flex flex-wrap gap-3 mb-8">
                            <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary-soft/15 text-primary">
                                📅 {state.itinerary.date}
                            </span>
                            <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary-soft/15 text-primary">
                                👥 {state.itinerary.groupSize} personas
                            </span>
                            <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary-soft/15 text-primary">
                                ⏱️ {Math.round(state.itinerary.totalDuration / 60)}h total
                            </span>
                        </div>

                        <ItineraryTimeline items={state.itinerary.items} />

                        <p className="text-xs text-text-muted mt-6 mb-4">
                            Solicita la cotización de tu recorrido. El precio, la disponibilidad y los prestadores se confirman antes de contratar.
                        </p>

                        <div className="space-y-3 pb-24">
                            <Button onClick={() => setShowModal(true)} fullWidth size="lg" className="">
                                Solicitar cotización
                            </Button>
                            <Button
                                onClick={() => {
                                    if (state.itinerary) {
                                        router.push(`/itinerary/${state.itinerary.id}`);
                                    }
                                }}
                                variant="secondary"
                                fullWidth
                            >
                                Ver itinerario completo
                            </Button>
                            <Button
                                onClick={() => {
                                    setShowResult(false);
                                    setStep(1);
                                }}
                                variant="ghost"
                                fullWidth
                            >
                                Modificar preferencias
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Confirmation Modal */}
            <ConfirmationModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                itinerary={state.itinerary}
                onFinish={() => {
                    dispatch({ type: 'CLEAR_PLAN' });
                    setShowModal(false);
                    setShowResult(false);
                    setStep(1);
                    router.push('/explore');
                }}
            />

            <Toast
                message="Plan guardado correctamente"
                isVisible={showToast}
                onDismiss={() => setShowToast(false)}
            />

            <style jsx>{`
                @keyframes slideRight {
                    from { opacity: 0; transform: translateX(20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes slideLeft {
                    from { opacity: 0; transform: translateX(-20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
            `}</style>
        </div>
    );
}
