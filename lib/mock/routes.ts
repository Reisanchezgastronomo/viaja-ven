import { RoutePreset } from '@/lib/types';

export const routes: RoutePreset[] = [
    {
        id: 'r1',
        slug: 'cafe-strudel',
        title: 'Café + Bakery',
        description: 'Café de origen, strudel de manzana y panes alemanes de masa madre: cuatro miradas al oficio y al sabor de La Colonia.',
        imageUrl: '/images/experiences/strudel-manzana.png',
        experienceSlugs: [
            'cafe-de-montana',
            'strudel-de-manzana',
            'panaderia-herencia-alemana',
            'selva-negra-tradicion',
        ],
    },
    {
        id: 'r2',
        slug: 'comida-tipica',
        title: 'Cocina tradicional coloniera',
        description: 'Tradición de mesa, charcutería artesanal y cultura cervecera alemana: los oficios y sabores de La Colonia.',
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gegrillter%20Schweinehaxen%20Becherbr%C3%A4u%20Bayreuth.jpg',
        experienceSlugs: [
            'cocina-herencia-alemana',
            'charcuteria-coloniera',
            'mesa-sabores-tradicionales',
            'cultura-cervecera-montana',
        ],
    },
    {
        id: 'r3',
        slug: 'en-familia',
        title: 'La Colonia en familia',
        description: 'Una mirada compartida a los sabores, paisajes y tradiciones que dan carácter a La Colonia.',
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Entrada%20Colonia%20Tovar.jpg',
        experienceSlugs: [
            'fresas-de-montana',
            'mercado-productos-locales',
            'paisajes-y-miradores',
            'mesa-para-compartir',
        ],
    },
];
