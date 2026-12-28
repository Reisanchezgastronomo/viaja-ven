// Una jerarquía de servicios compartida por cabecera y portada.
// Categorías, rutas, fichas y filtros conservan sus direcciones existentes.
export const viajaSections = [
  { id: 'comer', label: 'Dónde comer', href: '/explore?seccion=comer' },
  { id: 'experiencias', label: 'Experiencias y rutas', href: '/explore' },
  { id: 'programacion', label: 'Programación', href: '/explore?seccion=programacion' },
  { id: 'alojamiento', label: 'Alojamiento', href: '/explore?seccion=alojamiento' },
  { id: 'transporte', label: 'Transporte', href: '/explore?seccion=transporte' },
  { id: 'ofertas', label: 'Ofertas', href: '/explore?seccion=ofertas' },
  { id: 'mice', label: 'MICE', href: '/explore?seccion=mice', description: 'Empresas y grupos' },
] as const;

export function viajaNavigation(corridor: boolean) {
  return viajaSections.map(item => ({
    ...item,
    href: !corridor ? item.href : item.id === 'experiencias'
      ? '/destinos/montana-cacao-y-mar#explorar'
      : item.href + '&nodo=costa',
  }));
}

export function activeViajaSection(pathname: string, section: string | null, corridor: boolean) {
  if (corridor || pathname.startsWith('/rutas/') || pathname.startsWith('/x/')) return 'experiencias';
  if (pathname === '/explore') {
    if (!section) return 'experiencias';
    return viajaSections.find(item => item.id === section)?.id;
  }
  if (pathname.startsWith('/programas/')) return 'programacion';
  return undefined;
}
