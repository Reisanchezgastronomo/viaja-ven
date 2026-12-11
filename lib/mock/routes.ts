import { RoutePreset } from '@/lib/types';

export const routes: RoutePreset[] = [
    {
        id: 'r1',
        slug: 'cafe-strudel',
        title: 'Café + Bakery',
        description: 'Café, strudel de manzana y repostería de tradición coloniera.',
        imageUrl: '/images/experiences/strudel-manzana.png',
        experienceSlugs: [
            'cafe-muhstall',
            'strudel-de-manzana',
            'chocolates-moritz',
            'mermeladas-de-montana',
        ],
    },
    {
        id: 'r2',
        slug: 'comida-tipica',
        title: 'Cocina tradicional coloniera',
        description: 'Sabores, memoria culinaria e identidad de La Colonia.',
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Colonia%20Tovar%2C%20estado%20Aragua%2C%20Venezuela.jpg',
        experienceSlugs: [
            'restaurante-bergland',
            'embutidos-tovarenses',
            'oktoberfest-platter',
            'bratwurst-tradicional',
        ],
    },
    {
        id: 'r3',
        slug: 'en-familia',
        title: 'La Colonia en familia',
        description: 'Paisajes, tradiciones y momentos para descubrir juntos.',
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Entrada%20Colonia%20Tovar.jpg',
        experienceSlugs: [
            'fresas-con-crema',
            'mercado-tovarense',
            'paseo-mirador',
            'selva-negra-cake',
        ],
    },
];
