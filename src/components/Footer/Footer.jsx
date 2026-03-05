import { Link } from 'react-router-dom'
import LogoIcon from '../icons/LogoIcon.jsx'

const TRUST = [
    { icon: '🏆', label: 'Conductores certificados' },
    { icon: '🔒', label: 'Datos protegidos' },
    { icon: '⚡', label: 'Respuesta en 15 min' },
    { icon: '💰', label: 'Tarifa única' },
    { icon: '📍', label: 'Seguimiento en tiempo real' },
]

function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer style={{ background: '#040D1F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>

            {/* Trust bar */}
            <div className="py-4" style={{ background: 'rgba(0,229,160,0.04)', borderBottom: '1px solid rgba(0,229,160,0.1)' }}>
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
                        {TRUST.map(({ icon, label }) => (
                            <div key={label} className="flex items-center gap-2 text-sm" style={{ color: '#6B84A0' }}>
                                <span>{icon}</span>
                                <span>{label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main */}
            <div className="container py-14">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* Brand */}
                    <div className="flex flex-col gap-5">
                        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white hover:opacity-80 transition">
                            <LogoIcon />
                            <span>Moto <strong className="gradient-brand">Upar</strong></span>
                        </Link>
                        <p className="text-sm leading-relaxed" style={{ color: '#6B84A0' }}>
                            Mensajería urbana rápida, segura y confiable. Conductores certificados, tarifa única.
                        </p>
                        <a
                            href="https://wa.me/573022972368"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold w-fit transition-all hover:-translate-y-0.5"
                            style={{ background: '#25D366', color: '#fff', boxShadow: '0 4px 14px rgba(37,211,102,0.25)' }}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                            </svg>
                            +57 302 297 2368
                        </a>
                    </div>

                    {/* Nav */}
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-widest mb-5" style={{ color: '#00E5A0' }}>Navegación</h4>
                        <ul className="space-y-3">
                            {[
                                { to: '/', label: 'Inicio', link: true },
                                { to: '/nosotros', label: 'Nosotros', link: true },
                                { to: '/servicios', label: 'Servicios', link: true },
                                { to: '/#solicitar', label: 'Solicitar Servicio', link: false },
                            ].map(({ to, label, link }) => (
                                <li key={to}>
                                    {link
                                        ? <Link to={to} className="text-sm transition hover:text-white" style={{ color: '#6B84A0' }}>{label}</Link>
                                        : <a href={to} className="text-sm transition hover:text-white" style={{ color: '#6B84A0' }}>{label}</a>
                                    }
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-widest mb-5" style={{ color: '#00E5A0' }}>Servicios</h4>
                        <ul className="space-y-3 text-sm" style={{ color: '#6B84A0' }}>
                            {['Mensajería Express', 'Entregas Programadas', 'Tarifa Única Ciudad', 'Seguimiento en Tiempo Real'].map(s => (
                                <li key={s}>{s}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Guarantees */}
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-widest mb-5" style={{ color: '#00E5A0' }}>Garantías</h4>
                        <ul className="space-y-3">
                            {['Conductores Certificados', 'Cascos Esterilizados', 'Trayecto Seguro', 'Confort y Seguridad'].map(g => (
                                <li key={g} className="flex items-center gap-2 text-sm" style={{ color: '#6B84A0' }}>
                                    <span className="w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: 'rgba(0,229,160,0.15)', color: '#00E5A0' }}>✓</span>
                                    {g}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', color: '#6B84A0' }}>
                    <p>© {year} Moto Upar. Todos los derechos reservados.</p>
                    <p>Hecho con ❤️ para tu ciudad</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
