import Link from 'next/link';

const socialLinks = [
    {
        label: 'Instagram',
        href: '#',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
        ),
    },
    {
        label: 'TikTok',
        href: '#',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
            </svg>
        ),
    },
    {
        label: 'WhatsApp',
        href: 'https://wa.me/573019900983?text=Hola%20Rei%2C%20conoc%C3%AD%20VIAJA%20y%20quisiera%20conversar%20sobre%20una%20oportunidad%20de%20colaboraci%C3%B3n.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <footer className="relative border-t border-transparent bg-white">
            {/* Gradient top border */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="sm:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <span className="font-[family-name:var(--font-editorial)] text-2xl text-primary-dark">VIAJA</span>
                            <span className="ml-3 border-l border-line pl-3 text-xs uppercase tracking-[0.12em] text-text-muted">Venezuela Auténtica</span>
                        </Link>
                        <p className="text-sm text-text-muted leading-relaxed max-w-xs mb-6">
                            Explora la identidad gastronómica de La Colonia Tovar. Una plataforma de Venezuela Auténtica para conectar destinos, experiencias y visitantes.
                        </p>

                        <div className="mb-5 flex flex-wrap gap-3 text-xs font-semibold">
                            <a href="https://reisanchez-direccion-ejecutiva.netlify.app" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Dirección Ejecutiva</a>
                            <a href="https://integra-operacion-mvp.vercel.app" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">INTEGRA</a>
                        </div>

                        <p className="mt-6 max-w-xl text-[11px] leading-relaxed text-text-muted">
                            Fotografías territoriales: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Colonia_tovar.JPG" target="_blank" rel="noopener noreferrer">Dal89, dominio público</a>;
                            {' '}<a className="underline" href="https://commons.wikimedia.org/wiki/File:Colonia_Tovar,_estado_Aragua,_Venezuela.jpg" target="_blank" rel="noopener noreferrer">Aldo Sánchez</a>;
                            {' '}<a className="underline" href="https://commons.wikimedia.org/wiki/File:Entrada_Colonia_Tovar.jpg" target="_blank" rel="noopener noreferrer">Rjcastillo</a>;
                            {' '}<a className="underline" href="https://commons.wikimedia.org/wiki/File:Chuao.jpg" target="_blank" rel="noopener noreferrer">Isamarvda</a>.
                            Estas tres últimas fotografías: <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>; encuadre adaptado a la interfaz.
                        </p>

                        {/* Social icons */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className="w-10 h-10 rounded-xl bg-surface border border-line flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-4">Explorar</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/explore" className="text-sm text-text-muted hover:text-primary transition-colors hover-underline">
                                    Experiencias
                                </Link>
                            </li>
                            <li>
                                <Link href="/#rutas" className="text-sm text-text-muted hover:text-primary transition-colors hover-underline">
                                    Rutas curadas
                                </Link>
                            </li>
                            <li>
                                <Link href="/plan" className="text-sm text-text-muted hover:text-primary transition-colors hover-underline">
                                    Planificar visita
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Info */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-4">Información</h4>
                        <ul className="space-y-3">
                            <li className="text-sm text-text-muted flex items-center gap-2">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-primary shrink-0">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" />
                                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
                                </svg>
                                Colonia Tovar, Aragua
                            </li>
                            <li className="text-sm text-text-muted">Venezuela 🇻🇪</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-text-muted">
                        © {new Date().getFullYear()} VenezueLautentica · Turismo Gastronómico. Todos los derechos reservados.
                    </p>
                    <p className="text-xs text-text-muted">
                        Hecho con ❤️ desde Colonia Tovar
                    </p>
                </div>
            </div>
        </footer>
    );
}
