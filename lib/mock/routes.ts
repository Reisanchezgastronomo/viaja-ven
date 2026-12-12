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
        description: 'Cocina heredada, charcutería, bratwurst, mesas tradicionales y maridajes: seis experiencias gastronómicas para elegir a tu ritmo.',
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gegrillter%20Schweinehaxen%20Becherbr%C3%A4u%20Bayreuth.jpg',
        experienceSlugs: [
            'charcuteria-coloniera',
            'bratwurst-tradicional',
            'cocina-herencia-alemana',
            'mesa-sabores-tradicionales',
            'maridajes-de-malta',
            'cultura-cervecera-montana',
        ],
    },
    {
        id: 'r3',
        slug: 'en-familia',
        title: 'La Colonia en familia',
        description: 'Mercado, fresas, conservas, chocolate, strudel, mesa compartida y miradores: siete experiencias para combinar en familia.',
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Entrada%20Colonia%20Tovar.jpg',
        experienceSlugs: [
            'mercado-productos-locales',
            'fresas-de-montana',
            'conservas-de-montana',
            'chocolate-artesanal',
            'strudel-de-manzana',
            'mesa-para-compartir',
            'paisajes-y-miradores',
        ],
    },
];
