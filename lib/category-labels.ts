import type { Category } from '@/lib/types';

// Identidad de presentación: claves internas heredadas sin rehacer el motor de filtros.
const labels: Record<Category, string> = {
    'café y postres': 'Café + Bakery',
    'comida típica': 'Cocina tradicional',
    'cerveza artesanal': 'Cultura cervecera',
    'paseos cortos': 'Territorio y paisaje',
    'familiar': 'Experiencias en familia',
    'alemana': 'Tradición alemana',
};

export const categoryLabel = (category: Category) => labels[category];
