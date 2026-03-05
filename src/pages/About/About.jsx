// styles migrated to Tailwind

const TEAM_VALUES = [
    { icon: '🎯', title: 'Misión', desc: 'Conectar personas y empresas con el servicio de mensajería más rápido, seguro y confiable de la ciudad. Cada entrega es un compromiso con tu transacción.' },
    { icon: '🌟', title: 'Visión', desc: 'Ser la plataforma de mensajería urbana número uno reconocida por la excelencia en seguridad, velocidad y satisfacción de nuestros clientes.' },
    { icon: '💡', title: 'Valores', desc: 'Honestidad, responsabilidad, profesionalismo y cuidado. Cada conductor representa nuestros valores en cada trayecto.' },
]

const COMMITMENTS = [
    { icon: '🏆', title: 'Conductores Certificados', desc: 'Proceso riguroso de selección con verificación de antecedentes, pruebas técnicas y capacitación continua.' },
    { icon: '🪖', title: 'Cascos Esterilizados', desc: 'Protocolo de higiene y esterilización aplicado después de cada servicio para garantizar tu bienestar.' },
    { icon: '📍', title: 'Seguimiento Real', desc: 'Monitoreo constante de cada trayecto para asegurar que tu paquete llegue a salvo y a tiempo.' },
    { icon: '💬', title: 'Atención Personalizada', desc: 'Canal directo de comunicación por WhatsApp. Siempre hay alguien listo para atenderte.' },
    { icon: '🔒', title: 'Confidencialidad', desc: 'Tus datos y tus envíos son tratados con total discreción y seguridad en todo momento.' },
    { icon: '⭐', title: 'Oferta Destacada', desc: 'La mejor relación calidad-precio de la ciudad con una tarifa única sin importar el destino.' },
]

function About() {
    return (
        <>
            <AboutHero />
            <ValuesSection />
            <CommitmentsSection />
            <TeamSection />
        </>
    )
}

function AboutHero() {
    return (
        <section className="relative py-24 bg-gradient-to-br from-primary-700 to-primary-600 overflow-hidden">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-accent-400 rounded-full opacity-10 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-accent-400 rounded-full opacity-10 blur-3xl" />
            <div className="container px-4 relative z-10 max-w-3xl">
                <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase text-neutral-50 mb-4 before:content-[''] before:block before:w-6 before:h-0.5 before:bg-neutral-50 before:rounded">Quiénes somos</span>
                <h1 className="text-5xl font-bold text-white mb-6">
                    Más que mensajería,<br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-accent-400">somos tu aliado en la ciudad</span>
                </h1>
                <p className="text-xl text-neutral-100 mb-8">
                    Moto Upar nació con una misión clara: transformar la mensajería urbana en una experiencia
                    confiable, rápida y segura. Somos un equipo apasionado de profesionales comprometidos con
                    llevarte cada paquete con excelencia.
                </p>
                <div className="flex flex-wrap gap-3">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white text-sm font-medium">🏙️ Cobertura total de la ciudad</div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white text-sm font-medium">✅ 100% conductores verificados</div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white text-sm font-medium">⚡ Respuesta inmediata</div>
                </div>
            </div>
        </section>
    )
}

function ValuesSection() {
    return (
        <section className="py-16">
            <div className="container px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TEAM_VALUES.map(({ icon, title, desc }) => (
                        <div className="bg-white border border-neutral-200 rounded-xl p-8 hover:shadow-lg hover:border-primary-700 transition" key={title}>
                            <div className="text-4xl mb-4">{icon}</div>
                            <h3 className="text-2xl font-bold text-primary-700 mb-3">{title}</h3>
                            <p className="text-neutral-600">{desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

function CommitmentsSection() {
    return (
        <section className="py-16 bg-neutral-50">
            <div className="container px-4">
                <div className="text-center mb-12">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase text-primary-700 mb-4 before:content-[''] before:block before:w-6 before:h-0.5 before:bg-primary-700 before:rounded">Nuestro compromiso</span>
                    <h2 className="text-4xl font-bold text-primary-700 mb-2">
                        Estándares que nos <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-accent-400">diferencian</span>
                    </h2>
                    <p className="text-neutral-600 max-w-2xl mx-auto">
                        Cada detalle de nuestro servicio está diseñado para darte la mejor experiencia posible.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {COMMITMENTS.map(({ icon, title, desc }) => (
                        <div className="flex gap-4 p-6 bg-white border border-neutral-200 rounded-lg hover:border-primary-700 hover:shadow-md transition" key={title}>
                            <span className="text-3xl flex-shrink-0">{icon}</span>
                            <div>
                                <h4 className="text-lg font-bold text-primary-700 mb-2">{title}</h4>
                                <p className="text-neutral-600 text-sm">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

function TeamSection() {
    return (
        <section className="relative py-24 bg-gradient-to-br from-primary-700 to-primary-600 overflow-hidden">
            <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-accent-400 rounded-full opacity-10 blur-3xl" />
            <div className="container px-4 relative z-10 max-w-3xl text-center">
                <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase text-neutral-50 mb-4 before:content-[''] before:block before:w-6 before:h-0.5 before:bg-neutral-50 before:rounded">Únete a nuestra familia</span>
                <h2 className="text-5xl font-bold text-white mb-6">
                    Confía en el equipo que <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-accent-400">mueve la ciudad</span>
                </h2>
                <p className="text-xl text-neutral-100 mb-10">
                    Cada día salimos a las calles con el propósito de hacer tu vida más fácil.
                    Tu confianza es nuestro mayor motor.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
                    <a href="/#solicitar" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition">
                        🏍️ Solicitar Servicio
                    </a>
                    <a href="/servicios" className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition">
                        Ver Servicios
                    </a>
                </div>
            </div>
        </section>
    )
}

export default About
