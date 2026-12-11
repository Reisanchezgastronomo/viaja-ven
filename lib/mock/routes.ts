import { RoutePreset } from '@/lib/types';

export const routes: RoutePreset[] = [
    {
        id: 'r1',
        slug: 'cafe-strudel',
        title: 'Café + Bakery',
        description: 'Strudel de manzana, café y tradición panadera: sabores que cuentan la historia de La Colonia.',
        imageUrl: '/images/experiences/strudel-manzana.png',
        experienceSlugs: [
            'cafe-muhstall',
            'strudel-de-manzana',
            'pan-artesanal-aleman',
            'selva-negra-cake',
        ],
    },
    {
        id: 'r2',
        slug: 'comida-tipica',
        title: 'Cocina tradicional coloniera',
        description: 'Charcutería, cocina de herencia alemana y sabores locales: una identidad que también se descubre en la mesa.',
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gegrillter%20Schweinehaxen%20Becherbr%C3%A4u%20Bayreuth.jpg',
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
        description: 'Una mirada compartida a los sabores, paisajes y tradiciones que dan carácter a La Colonia.',
        imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Entrada%20Colonia%20Tovar.jpg',
        experienceSlugs: [
            'fresas-con-crema',
            'mercado-tovarense',
            'paseo-mirador',
            'la-casita-del-fondue',
        ],
    },
];
