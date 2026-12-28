'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Button from '@/components/ui/Button';
import { usePlan } from '@/lib/plan-context';

const navItems = [
    { label: 'Categorías', href: '/explore' },
    { label: 'Rutas gastronómicas', href: '/#rutas' },
    { label: 'Dónde comer', href: '/explore?seccion=comer' },
    { label: 'Programación', href: '/explore?seccion=programacion' },
    { label: 'Alojamiento', href: '/explore?seccion=alojamiento' },
    { label: 'Transporte', href: '/explore?seccion=transporte' },
    { label: 'Ofertas', href: '/explore?seccion=ofertas' },
    { label: 'MICE', href: '/explore?seccion=mice' },
];

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const { state, dispatch } = usePlan();
    // Un itinerario ya generado no debe quedar seleccionado cuando el
    // visitante inicia otra exploración mediante la cabecera.
    const leaveCompletedItinerary = () => {
        if (state.itinerary) dispatch({ type: 'CLEAR_PLAN' });
    };
    const isCostaConcept = ['/destinos/costa-araguena','/destinos/montana-cacao-y-mar','/costa'].includes(pathname);
    const currentNavItems = isCostaConcept
        ? [
            { label: 'VIAJA', href: '/' },
            { label: 'El corredor', href: '/destinos/montana-cacao-y-mar#explorar' },
            { label: 'La Colonia Tovar', href: '/#rutas' },
            { label: 'Dónde comer', href: '/explore?seccion=comer&nodo=costa' },
            { label: 'Programación', href: '/explore?seccion=programacion&nodo=costa' },
            { label: 'Alojamiento', href: '/explore?seccion=alojamiento&nodo=costa' },
            { label: 'Transporte', href: '/explore?seccion=transporte&nodo=costa' },
            { label: 'Ofertas', href: '/explore?seccion=ofertas&nodo=costa' },
            { label: 'MICE', href: '/explore?seccion=mice&nodo=costa' },
          ]
        : navItems;
    const headerCtaHref = isCostaConcept ? '/destinos/montana-cacao-y-mar#explorar' : '/plan';
    const headerCtaLabel = isCostaConcept ? 'Explorar el corredor' : 'Crear mi recorrido';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check initial
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Determine header appearance states
    const isTransparent = false; // La nueva portada editorial utiliza papel claro: legibilidad permanente.

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out ${isTransparent
                ? 'bg-transparent border-transparent'
                : 'bg-[#FFFCF8]/95 border-b border-[#DCD2C8]'
                } ${isScrolled ? 'h-14' : 'h-16'}`}
        >
            <div className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-full`}>
                {/* Logo */}
                <Link href="/" onClick={leaveCompletedItinerary} className="flex items-center gap-2.5 group">
                    <span className={`font-[family-name:var(--font-editorial)] text-2xl tracking-[0.02em] ${isTransparent ? 'text-white' : 'text-primary-dark'}`}>VIAJA</span>
                    <span className={`hidden sm:block border-l pl-3 text-[10px] uppercase tracking-[0.17em] ${isTransparent ? 'text-white/85 border-white/40' : 'text-text-muted border-line'}`}>Venezuela Auténtica</span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden xl:flex items-center gap-4 2xl:gap-8" aria-label="Navegación principal">
                    {currentNavItems.map((item) => {
                        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href.split('#')[0]));
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={leaveCompletedItinerary}
                                className={`relative text-sm font-medium transition-colors hover-underline ${isTransparent
                                    ? 'text-white/90 hover:text-white'
                                    : isActive ? 'text-primary' : 'text-[#51443C] hover:text-primary-dark'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop CTA */}
                <div className="hidden xl:block">
                    <Button
                        href={headerCtaHref}
                        onClick={() => dispatch({ type: 'CLEAR_PLAN' })}
                        size="sm"
                        className={`transition-all duration-300 ${isTransparent
                            ? '!bg-white/20 !backdrop-blur-md !border-white/30 !text-white hover:!bg-white hover:!text-primary-dark shadow-lg'
                            : ''
                            }`}
                    >
                        {headerCtaLabel}
                    </Button>
                </div>

                {/* Mobile hamburger */}
                <button
                    className={`xl:hidden p-2 rounded-lg transition-colors cursor-pointer ${isTransparent
                        ? 'text-white hover:bg-white/10'
                        : 'text-[#30231E] hover:bg-[#E8D5CC]/40'
                        }`}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile menu */}
            <div className={`xl:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                }`}>
                <nav
                    className="bg-white/95 backdrop-blur-xl border-t border-gray-100 px-4 py-6 space-y-2 shadow-xl"
                    aria-label="Menú móvil"
                >
                    {currentNavItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => { leaveCompletedItinerary(); setMobileOpen(false); }}
                                className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${isActive
                                    ? 'bg-primary/5 text-primary'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                    <div className="pt-4 px-2">
                        <Button href={headerCtaHref} fullWidth size="md" onClick={() => { dispatch({ type: 'CLEAR_PLAN' }); setMobileOpen(false); }}>
                            {headerCtaLabel}
                        </Button>
                    </div>
                </nav>
            </div>
        </header>
    );
}
