import { useEffect } from 'react'
import RequestForm from '../../components/RequestForm/RequestForm.jsx'

const FEATURES = [
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
        ),
        title: 'Conductores Certificados',
        desc: 'Verificación de antecedentes, pruebas técnicas y capacitación continua. Cada conductor aprobado por nuestro equipo.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
        ),
        title: 'Respuesta en 15 min',
        desc: 'Desde que envías tu solicitud hasta que el conductor está en tu puerta. El tiempo más rápido de la ciudad.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
        ),
        title: 'Trayecto Monitorado',
        desc: 'Seguimiento en tiempo real de tu envío. Sabemos dónde está tu paquete en todo momento.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
        ),
        title: 'Tarifa Única',
        desc: 'Un solo precio para cualquier sector de la ciudad. Sin cobros por distancia, sin sorpresas al final.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
        ),
        title: 'Datos Protegidos',
        desc: 'Tu información y la de tus envíos son tratados con total discreción y seguridad en cada operación.',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
        ),
        title: 'Entregas Express',
        desc: 'Para cuando no puedes esperar. Priorizamos tu envío y lo entregamos en el menor tiempo posible.',
    },
]

const STATS = [
    { value: '2,000+', label: 'Entregas completadas' },
    { value: '98%', label: 'Clientes satisfechos' },
    { value: '15 min', label: 'Tiempo de respuesta' },
    { value: '100%', label: 'Cobertura de la ciudad' },
]

function Home() {
    useEffect(() => {
        const scrollToElement = () => {
            const hash = window.location.hash
            if (hash === '#solicitar') {
                const elemento = document.getElementById('solicitar')
                if (elemento) setTimeout(() => elemento.scrollIntoView({ behavior: 'smooth' }), 100)
            }
        }
        scrollToElement()
        window.addEventListener('hashchange', scrollToElement)
        return () => window.removeEventListener('hashchange', scrollToElement)
    }, [])

    return (
        <>
            <FormSection />
            <FeaturesSection />
            <StatsSection />
            <CtaSection />
        </>
    )
}

function FormSection() {
    return (
        <section
            className="relative min-h-screen flex items-center overflow-hidden dot-grid"
            id="solicitar"
            style={{ background: 'linear-gradient(160deg, #040D1F 0%, #071228 40%, #0C1A38 100%)' }}
        >
            <div className="absolute top-1/4 -left-32 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,229,160,0.12) 0%, transparent 70%)' }} />
            <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(77,166,255,0.1) 0%, transparent 70%)' }} />

            <div className="container relative z-10 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8 order-2 lg:order-1">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border"
                            style={{ background: 'rgba(0,229,160,0.08)', borderColor: 'rgba(0,229,160,0.25)', color: '#00E5A0' }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A0] animate-pulse" />
                            Disponible ahora · Toda la ciudad
                        </div>

                        <h1 className="text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight">
                            Tu mensajero<br />
                            en <span className="gradient-brand">minutos</span>,<br />
                            no en horas
                        </h1>

                        <p className="text-[#A8BAD0] text-lg leading-relaxed max-w-md">
                            Conductores certificados, tarifa única, seguimiento en tiempo real.
                            Sin apps, directo por WhatsApp.
                        </p>

                        <div className="space-y-3 pt-2">
                            {[
                                'Completa el formulario en 30 segundos',
                                'Recibe confirmación por WhatsApp',
                                'El conductor llega en ~15 minutos',
                                'Entrega confirmada',
                            ].map((text, i) => (
                                <div key={text} className="flex items-center gap-4">
                                    <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-[#040D1F]"
                                        style={{ background: 'linear-gradient(135deg, #00E5A0, #4DA6FF)' }}>
                                        {i + 1}
                                    </div>
                                    <span className="text-[#A8BAD0] text-sm">{text}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                            {['🏆 Certificados', '🔒 Datos seguros', '⚡ Express'].map(t => (
                                <span key={t} className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#A8BAD0]"
                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="order-1 lg:order-2">
                        <RequestForm />
                    </div>
                </div>
            </div>
        </section>
    )
}

function FeaturesSection() {
    return (
        <section className="py-24" style={{ background: '#071228' }} id="caracteristicas">
            <div className="container">
                <div className="text-center mb-14">
                    <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#00E5A0' }}>
                        ¿Por qué elegirnos?
                    </p>
                    <h2 className="text-4xl font-black text-white tracking-tight">
                        Estándares que{' '}
                        <span className="gradient-brand">marcan la diferencia</span>
                    </h2>
                    <p className="mt-4 max-w-lg mx-auto" style={{ color: '#6B84A0' }}>
                        Cada detalle de nuestro servicio está diseñado para darte seguridad y tranquilidad.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {FEATURES.map((f) => <FeatureCard key={f.title} {...f} />)}
                </div>
            </div>
        </section>
    )
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="glass rounded-2xl p-6 group hover:border-[rgba(0,229,160,0.3)] transition-all duration-300 hover:-translate-y-1"
            style={{ background: 'rgba(255,255,255,0.03)' }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                style={{ background: 'rgba(0,229,160,0.1)', color: '#00E5A0' }}>
                {icon}
            </div>
            <h3 className="text-white font-bold mb-2 text-sm">{title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: '#6B84A0' }}>{desc}</p>
        </div>
    )
}

function StatsSection() {
    return (
        <section className="py-16 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0C1A38 0%, #112044 100%)' }}>
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #00E5A0, transparent)' }} />
            <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #4DA6FF, transparent)' }} />

            <div className="container">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {STATS.map(({ value, label }) => (
                        <div key={label} className="space-y-1">
                            <div className="text-4xl font-black gradient-brand">{value}</div>
                            <div className="text-sm" style={{ color: '#6B84A0' }}>{label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

function CtaSection() {
    return (
        <section className="py-24 relative overflow-hidden" style={{ background: '#040D1F' }}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[300px] rounded-full"
                    style={{ background: 'radial-gradient(ellipse, rgba(0,229,160,0.06) 0%, transparent 70%)' }} />
            </div>

            <div className="container relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8 border"
                    style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: '#6B84A0' }}>
                    {[1,2,3,4,5].map(i => (
                        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#FFD166">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                    ))}
                    <span className="ml-1">2,000+ clientes confían en nosotros · 98% satisfacción</span>
                </div>

                <h2 className="text-5xl font-black text-white mb-4 tracking-tight">
                    ¿Listo para tu primera entrega?
                </h2>
                <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: '#6B84A0' }}>
                    Sin descargas, sin registro, sin complicaciones.<br />
                    Solo completa el formulario y listo.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <a href="#solicitar"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-[#040D1F] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                        style={{ background: 'linear-gradient(135deg, #00E5A0, #00C98A)', boxShadow: '0 8px 24px rgba(0,229,160,0.3)' }}>
                        Solicitar Servicio
                    </a>
                    <a href="https://wa.me/573022972368"
                        target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-white transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 border"
                        style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.12)' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                        Hablar por WhatsApp
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Home
