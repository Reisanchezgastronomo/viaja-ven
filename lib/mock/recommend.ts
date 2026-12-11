import { experiences } from './experiences';
import { routes } from './routes';
import type { PlanSelections, Itinerary, ItineraryItem, Experience } from '@/lib/types';

/**
 * En VIAJA, elegir una ruta es una restricción de contenido, no una sugerencia.
 * Se recalculan los perfiles desde el catálogo actual para no reutilizar fichas
 * antiguas que el navegador guardó en versiones anteriores del demostrador.
 */
export function generateItinerary(
    selections: PlanSelections,
    chosenExperiences: Experience[] = [],
    selectedRouteSlug: string | null = null,
): Itinerary {
    const { date, timeOfDay, groupSize, interests, budget, pace } = selections;
    const route = routes.find((r) => r.slug === selectedRouteSlug);

    // Sustituir objetos antiguos por sus fichas vigentes y deduplicar.
    const seenIds = new Set<string>();
    const chosenCurrent = chosenExperiences
        .map((item) => experiences.find((current) => current.id === item.id))
        .filter((item): item is Experience => Boolean(item))
        .filter((item) => {
            if (seenIds.has(item.id)) return false;
            seenIds.add(item.id);
            return true;
        });

    let selected: Experience[];

    if (route) {
        // Una ruta jamás añade experiencias de otra categoría o itinerario.
        const allowed = new Set(route.experienceSlugs);
        selected = chosenCurrent.filter((item) => allowed.has(item.slug));
    } else {
        // Exploración libre: los intereses son filtros reales, no meros puntos
        // de puntuación que podrían dejar pasar otro tipo de experiencia.
        const eligible = experiences.filter((item) =>
            interests.includes(item.category) &&
            (!budget || budget === 'premium' ||
                (budget === 'medio' ? item.priceTier !== 'premium' : item.priceTier === 'económico'))
        );

        const eligibleIds = new Set(eligible.map((item) => item.id));
        const explicit = chosenCurrent.filter((item) => eligibleIds.has(item.id));

        // No sustituir selecciones explícitas por recomendaciones ajenas.
        selected = explicit.length > 0 ? explicit : eligible;

        // Sólo la recomendación automática se limita según el ritmo.
        if (explicit.length === 0) {
            const limit = pace === 'relajado' ? 3 : pace === 'intenso' ? 6 : 4;
            selected = selected.slice(0, limit);
        }
    }

    // 5. Assign time slots
    const startHours: Record<string, number> = {
        mañana: 8,
        mediodía: 11,
        tarde: 14,
    };
    let currentHour = startHours[timeOfDay || 'mañana'] || 9;

    const items: ItineraryItem[] = selected.map((experience, i) => {
        const hour = Math.floor(currentHour);
        const minutes = Math.round((currentHour - hour) * 60);
        const timeStr = `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;

        // Add duration + 30 min travel buffer
        currentHour += experience.durationMinutes / 60 + 0.5;

        return {
            id: `item-${i + 1}`,
            time: timeStr,
            experience,
        };
    });

    const totalDuration = selected.reduce((sum, e) => sum + e.durationMinutes, 0);

    return {
        id: `itin-${Date.now()}`,
        date: date || new Date().toISOString().split('T')[0],
        groupSize,
        pace: pace || 'balanceado',
        budget: budget || 'medio',
        items,
        totalDuration,
    };
}
