'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Footer() {
    const isCostaConcept = ['/destinos/costa-araguena','/destinos/montana-cacao-y-mar','/costa'].includes(usePathname());
    return (
        <footer className="relative border-t border-line bg-[#F3F0E9]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="sm:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <span className="font-[family-name:var(--font-editorial)] text-2xl text-primary-dark">VIAJA</span>
                            <span className="ml-3 border-l border-line pl-3 text-xs uppercase tracking-[0.12em] text-text-muted">Venezuela Auténtica</span>
                        </Link>
                        <p className="text-sm text-text-muted leading-relaxed max-w-xs mb-6">
                            Descubre Venezuela a través del turismo gastronómico. VIAJA conecta destinos, experiencias y servicios todo el año. Una plataforma propia de Venezuela Auténtica.
                        </p>

                        <div className="mb-5 flex flex-wrap gap-3 text-xs font-semibold">
                            <a href="https://venezuela-autentica.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Venezuela Auténtica</a>
                            <a href="https://reisanchez-direccion-ejecutiva.netlify.app" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Dirección Ejecutiva</a>
                            <a href="https://reisanchez-direccion-ejecutiva.netlify.app/integra" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">MASTERITY OPS</a>
                            <Link href="/descubre-venezuela-autentica" className="text-primary underline underline-offset-4">Descubre a VenezueLAuténtica</Link>
                        </div>

                        <p className="mt-6 max-w-xl text-[11px] leading-relaxed text-text-muted">
                            Créditos de fotografía: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Colonia_Tovar,_estado_Aragua,_Venezuela.jpg" target="_blank" rel="noopener noreferrer">Aldo Sánchez · paisaje de La Colonia Tovar</a>
                            {' '}(<a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>);
                            {' '}<a className="underline" href="https://commons.wikimedia.org/wiki/File:Gegrillter_Schweinehaxen_Becherbr%C3%A4u_Bayreuth.jpg" target="_blank" rel="noopener noreferrer">Benreis · plato de tradición alemana</a>
                            {' '}(<a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>; fotografía culinaria referencial tomada en Alemania);
                            {' '}<a className="underline" href="https://commons.wikimedia.org/wiki/File:Entrada_Colonia_Tovar.jpg" target="_blank" rel="noopener noreferrer">Rjcastillo · entrada de La Colonia</a>
                            {' '}(<a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>);
                            {' '}<a className="underline" href="https://commons.wikimedia.org/wiki/File:Cacao_Chuao_1.jpg" target="_blank" rel="noopener noreferrer">Bucare2011 · patio de secado de Chuao</a>
                            {' '}(<a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>).
                            Se han adaptado encuadres para la interfaz.
                        </p>

                        <a className="mt-6 inline-flex border-b border-primary-dark pb-1 text-sm font-medium text-primary-dark" href="https://wa.me/573019900983?text=Hola%20Rei%2C%20conoc%C3%AD%20VIAJA%20y%20quisiera%20conversar." target="_blank" rel="noopener noreferrer">Conversar sobre VIAJA</a>
                    </div>

                    {/* Navegación contextual: no enviar Costa conceptual al planificador coloniero */}
                    <div>
                        <h4 className="mb-4 text-sm font-semibold text-[#30231E]">Explorar</h4>
                        <ul className="space-y-3">
                            {isCostaConcept ? (
                                <>
                                    <li><Link href="/" className="text-sm text-text-muted hover:text-primary-dark">VIAJA · Inicio</Link></li>
                                    <li><Link href="/destinos/montana-cacao-y-mar#explorar" className="text-sm text-text-muted hover:text-primary-dark">Experiencias del corredor</Link></li>
                                    <li><Link href="/#rutas" className="text-sm text-text-muted hover:text-primary-dark">La Colonia Tovar</Link></li>
                                </>
                            ) : (
                                <>
                                    <li><Link href="/explore" className="text-sm text-text-muted hover:text-primary-dark">Experiencias</Link></li>
                                    <li><Link href="/#rutas" className="text-sm text-text-muted hover:text-primary-dark">Rutas de La Colonia Tovar</Link></li>
                                    <li><Link href="/plan" className="text-sm text-text-muted hover:text-primary-dark">Planificar La Colonia Tovar</Link></li>
                                </>
                            )}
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
                            <li className="text-sm text-text-muted">Venezuela</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-text-muted">
                        © {new Date().getFullYear()} Venezuela Auténtica · VIAJA | Turismo gastronómico.
                    </p>
                    <p className="text-xs text-text-muted">
                        Experiencias · Rutas · Identidad · Negocio
                    </p>
                </div>
            </div>
        </footer>
    );
}
