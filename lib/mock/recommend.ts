import { experiences } from './experiences';
import type { PlanSelections, Itinerary, ItineraryItem, Experience } from '@/lib/types';
import { normalizeSegment } from '@/lib/segments';

/**
 * Deterministic recommendation engine.
 * Composes an itinerary based on planner selections.
 */
export function generateItinerary(selections: PlanSelections, chosen: Experience[] = [], exactRoute=false): Itinerary {
    const {
        date,
        timeOfDay,
        groupSize,
        interests,
        budget,
        pace,
    } = selections;

    // Preferencias de identidad, no categorías genéricas. Nunca rellenar con un segmento ajeno.
    const wanted=new Set(interests.map(normalizeSegment).filter(Boolean));
    const selected=chosen.flatMap(c=>experiences.filter(e=>e.slug===c.slug));
    const maxItems=pace==='relajado'?3:pace==='intenso'?6:4;
    if(!exactRoute){
        const candidates=experiences.filter(e=>wanted.has(normalizeSegment(e.category)));
        const affordable=(e:Experience)=>budget==='económico'?e.priceTier==='económico':budget==='medio'?e.priceTier!=='premium':true;
        const ranked=[...candidates.filter(affordable),...candidates.filter(e=>!affordable(e))];
        for(const interest of wanted){
            if(selected.length>=maxItems)break;
            if(selected.some(e=>normalizeSegment(e.category)===interest))continue;
            const candidate=ranked.find(e=>normalizeSegment(e.category)===interest&&!selected.some(s=>s.id===e.id));
            if(candidate)selected.push(candidate);
        }
        for(const e of ranked){
            if(selected.length>=maxItems)break;
            if(!selected.some(s=>s.id===e.id))selected.push(e);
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

    const totalDuration = selected.reduce((sum, e) => sum + e.durationMinutes, 0) + Math.max(0, items.length - 1) * 30;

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
