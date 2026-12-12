'use client';

import {
    createContext,
    useContext,
    useReducer,
    useEffect,
    useCallback,
    type ReactNode,
} from 'react';
import type { PlanState, PlanAction, Experience } from '@/lib/types';
import { experiences } from '@/lib/mock/experiences';
import { routes } from '@/lib/mock/routes';

// Nuevo esquema: no heredar itinerarios y fichas antiguas de las primeras pruebas.
const STORAGE_KEY = 'viaja-plan-v2';

export const initialState: PlanState = {
    selections: {
        date: null,
        timeOfDay: null,
        groupSize: 2,
        interests: [],
        budget: null,
        pace: null,
    },
    selectedExperiences: [],
    selectedRouteSlug: null,
    itinerary: null,
    savedAt: null,
};

export function planReducer(state: PlanState, action: PlanAction): PlanState {
    switch (action.type) {
        case 'SET_DATE':
            return {
                ...state,
                selections: { ...state.selections, date: action.payload },
            };
        case 'SET_TIME_OF_DAY':
            return {
                ...state,
                selections: { ...state.selections, timeOfDay: action.payload },
            };
        case 'SET_GROUP_SIZE':
            return {
                ...state,
                selections: { ...state.selections, groupSize: action.payload },
            };
        case 'TOGGLE_INTEREST': {
            const interests = state.selections.interests.includes(action.payload)
                ? state.selections.interests.filter((i) => i !== action.payload)
                : [...state.selections.interests, action.payload];
            return {
                ...state,
                selections: { ...state.selections, interests },
            };
        }
        case 'SET_BUDGET':
            return {
                ...state,
                selections: { ...state.selections, budget: action.payload },
            };
        case 'SET_PACE':
            return {
                ...state,
                selections: { ...state.selections, pace: action.payload },
            };
        case 'ADD_EXPERIENCE':
            if (state.selectedExperiences.find((e) => e.id === action.payload.id)) {
                return state;
            }
            return {
                ...state,
                selectedExperiences: [...state.selectedExperiences, action.payload],
            };
        case 'REMOVE_EXPERIENCE':
            return {
                ...state,
                selectedExperiences: state.selectedExperiences.filter(
                    (e) => e.id !== action.payload
                ),
            };
        case 'SET_ITINERARY':
            return {
                ...state,
                itinerary: action.payload,
                savedAt: new Date().toISOString(),
            };
        case 'START_ROUTE':
            // Una ruta nueva es una sesión nueva, incluso cuando comparte experiencias
            // con la anterior. No transferir fecha, filtros, selección ni itinerario.
            return {
                ...initialState,
                selectedRouteSlug: action.payload.slug,
            };
        case 'PREPARE_ROUTE_PLAN': {
            // Continuar la MISMA ruta sí conserva lo elegido conscientemente.
            // Enlaces externos/anteriores nunca heredan otra ruta.
            if (state.selectedRouteSlug !== action.payload.slug) {
                return { ...initialState, selectedRouteSlug: action.payload.slug };
            }
            const allowed = new Set(action.payload.experienceSlugs);
            return {
                ...state,
                selectedExperiences: state.selectedExperiences
                    .filter((e) => allowed.has(e.slug))
                    .map((e) => experiences.find((current) => current.id === e.id))
                    .filter((e): e is Experience => Boolean(e)),
                itinerary: null,
                savedAt: null,
            };
        }
        case 'START_FREE_PLAN':
            // La selección explícita del explorador es un plan válido por sí misma.
            // Salir de la ruta anterior sin borrar las experiencias escogidas.
            return {
                ...state,
                selectedRouteSlug: null,
                itinerary: null,
                savedAt: null,
            };
        case 'CLEAR_PLAN':
            return initialState;
        default:
            return state;
    }
}

interface PlanContextValue {
    state: PlanState;
    dispatch: React.Dispatch<PlanAction>;
    addExperience: (experience: Experience) => void;
    removeExperience: (id: string) => void;
    isInPlan: (id: string) => boolean;
    experienceCount: number;
}

const PlanContext = createContext<PlanContextValue | null>(null);

export function PlanProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(planReducer, initialState, (initial) => {
        if (typeof window === 'undefined') return initial;
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (!saved) return initial;
            const candidate = JSON.parse(saved) as PlanState;
            const selectedRouteSlug = routes.some((r) => r.slug === candidate?.selectedRouteSlug)
                ? candidate.selectedRouteSlug
                : null;
            const route = routes.find((r) => r.slug === selectedRouteSlug);
            const allowed = route ? new Set(route.experienceSlugs) : null;
            const selectedExperiences = Array.isArray(candidate?.selectedExperiences)
                ? candidate.selectedExperiences
                    .map((exp) => experiences.find((current) => current.id === exp?.id))
                    .filter((exp): exp is Experience => Boolean(exp))
                    .filter((exp) => !allowed || allowed.has(exp.slug))
                : [];
            // Revalidar fichas y etapas también al recargar la pestaña.
            const itineraryItems = candidate?.itinerary?.items;
            const itemsCurrent = Array.isArray(itineraryItems)
                ? itineraryItems.map((item) => ({
                    ...item,
                    experience: experiences.find((exp) => exp.id === item?.experience?.id),
                }))
                : [];
            const validItinerary = itemsCurrent.length > 0 && itemsCurrent.every(
                (item) => item.experience && (!allowed || allowed.has(item.experience.slug))
            );
            return {
                ...initial,
                selections: { ...initial.selections, ...candidate.selections },
                selectedRouteSlug,
                selectedExperiences,
                itinerary: validItinerary && candidate.itinerary
                    ? { ...candidate.itinerary, items: itemsCurrent as typeof candidate.itinerary.items }
                    : null,
                savedAt: validItinerary ? candidate.savedAt : null,
            };
        } catch {
            return initial;
        }
    });

    // Persist to localStorage
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
            // silent fail
        }
    }, [state]);

    const addExperience = useCallback(
        (experience: Experience) => dispatch({ type: 'ADD_EXPERIENCE', payload: experience }),
        []
    );

    const removeExperience = useCallback(
        (id: string) => dispatch({ type: 'REMOVE_EXPERIENCE', payload: id }),
        []
    );

    const isInPlan = useCallback(
        (id: string) => state.selectedExperiences.some((e) => e.id === id),
        [state.selectedExperiences]
    );

    return (
        <PlanContext.Provider
            value={{
                state,
                dispatch,
                addExperience,
                removeExperience,
                isInPlan,
                experienceCount: state.selectedExperiences.length,
            }}
        >
            {children}
        </PlanContext.Provider>
    );
}

export function usePlan() {
    const ctx = useContext(PlanContext);
    if (!ctx) throw new Error('usePlan must be used within PlanProvider');
    return ctx;
}
