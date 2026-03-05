import RequestForm from '../../components/RequestForm/RequestForm.jsx'
// styles migrated to Tailwind

const SERVICES_LIST = [
    {
        icon: '⚡',
        badge: 'Más popular',
        title: 'Mensajería Express',
        desc: 'Recoge y entrega tu paquete en el menor tiempo posible. Ideal para documentos urgentes, encomiendas y sorpresas de último momento.',
        features: ['Entrega el mismo día', 'Seguimiento en tiempo real', 'Confirmación de entrega', 'Disponible 7 días'],
        color: 'blue',
    },
    {
        icon: '📅',
        badge: 'Planificado',
        title: 'Entregas Programadas',
        desc: 'Agenda tu entrega con anticipación. Perfecto para envíos recurrentes y empresas que necesitan logística regular.',
        features: ['Horario flexible', 'Confirmación previa', 'Prioridad de servicio', 'Rutas optimizadas'],
        color: 'gold',
    },
    {
        icon: '🏢',
        badge: 'Empresarial',
        title: 'Servicio Corporativo',
        desc: 'Soluciones de mensajería para empresas y emprendedores. Gestión de múltiples envíos con facturación simplificada.',
        features: ['Múltiples envíos', 'Reporte de entregas', 'Contacto dedicado', 'Tarifas especiales'],
        color: 'purple',
    },
]

const PAYMENT_METHODS = [
    { icon: '💵', method: 'Efectivo' },
    { icon: '💳', method: 'Tarjeta de crédito/débito' },
    { icon: '📱', method: 'Nequi' },
    { icon: '📱', method: 'Daviplata' },
    { icon: '🏦', method: 'Transferencia bancaria' },
]

const WHY_US = [
    { icon: '🏆', text: 'Conductores 100% certificados y verificados' },
    { icon: '🪖', text: 'Cascos esterilizados en cada servicio' },
    { icon: '🛡️', text: 'Trayecto seguro monitoreado' },
    { icon: '💰', text: 'Tarifa única a cualquier sector de la ciudad' },
    { icon: '⚡', text: 'Respuesta en menos de 15 minutos' },
    { icon: '🌟', text: 'Oferta comercial destacada en la ciudad' },
]

function Services() {
    return (
        <>
            <ServicesHero />
            <ServicesListSection />
            <PricingSection />
            <WhyUsSection />
            <ServiceFormSection />
        </>
    )
}

function ServicesHero() {
    return (
        <section className="relative py-24 bg-gradient-to-br from-primary-700 to-primary-600 overflow-hidden">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-accent-400 rounded-full opacity-10 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-accent-400 rounded-full opacity-10 blur-3xl" />
            <div className="container px-4 relative z-10">
                <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase text-neutral-50 mb-4 before:content-[''] before:block before:w-6 before:h-0.5 before:bg-neutral-50 before:rounded">Nuestros servicios</span>
                <h1 className="text-5xl font-bold text-white mb-6">
                    Todo lo que necesitas<br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-accent-400">en una sola plataforma</span>
                </h1>
                <p className="text-xl text-neutral-100 max-w-2xl">
                    Desde entregas urgentes hasta soluciones empresariales, tenemos el servicio perfecto para cada necesidad.
                    Una tarifa, máxima seguridad, cobertura total.
                </p>
            </div>
        </section>
    )
}

function ServicesListSection() {
    return (
        <section className="py-16">
            <div className="container px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {SERVICES_LIST.map((service) => (
                        <ServiceCard key={service.title} {...service} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function ServiceCard({ icon, badge, title, desc, features }) {
    return (
        <div className="bg-white border-2 border-neutral-200 rounded-xl p-6 hover:shadow-xl hover:border-primary-700 transition">
            <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{icon}</div>
                <span className="px-3 py-1 bg-accent-400 text-primary-700 text-xs font-semibold rounded-full">{badge}</span>
            </div>
            <h3 className="text-2xl font-bold text-primary-700 mb-3">{title}</h3>
            <p className="text-neutral-600 mb-4">{desc}</p>
            <ul className="space-y-2 mb-6">
                {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-neutral-700 text-sm">
                        <span className="text-accent-400 font-bold">✓</span>
                        <span>{f}</span>
                    </li>
                ))}
            </ul>
            <a href="#solicitar" className="inline-block text-primary-700 font-semibold hover:text-primary-600 transition">
                Solicitar este servicio →
            </a>
        </div>
    )
}

function PricingSection() {
    return (
        <section className="py-16 bg-neutral-50">
            <div className="container px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase text-primary-700 mb-4 before:content-[''] before:block before:w-6 before:h-0.5 before:bg-primary-700 before:rounded">Tarifas transparentes</span>
                        <h2 className="text-4xl font-bold text-primary-700 mb-4">
                            Una sola tarifa,<br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-accent-400">toda la ciudad</span>
                        </h2>
                        <p className="text-neutral-600 mb-8">
                            Sin tarifas ocultas, sin cobros por distancia, sin sorpresas.
                            Nuestra tarifa única aplica para cualquier sector de la ciudad.
                            Eso se llama <strong>transparencia</strong>.
                        </p>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-neutral-700">⚡ Sin cobros adicionales por distancia</div>
                            <div className="flex items-center gap-2 text-neutral-700">🔒 Precio acordado antes de la entrega</div>
                            <div className="flex items-center gap-2 text-neutral-700">📱 Paga como prefieras</div>
                        </div>
                    </div>
                    <div className="bg-white border-2 border-primary-700 rounded-xl p-8 shadow-lg">
                        <div className="inline-block px-4 py-2 bg-accent-400 text-primary-700 text-sm font-semibold rounded-full mb-4">Tarifa Única</div>
                        <h3 className="text-3xl font-bold text-primary-700 mb-4">Un precio<br /><span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-accent-400">para toda la ciudad</span></h3>
                        <p className="text-neutral-600 mb-4">Consulta nuestra tarifa vía WhatsApp — ¡siempre la mejor del mercado!</p>
                        <div className="border-t border-neutral-200 my-6" />
                        <h4 className="font-semibold text-primary-700 mb-3">Formas de pago aceptadas:</h4>
                        <div className="space-y-2 mb-6">
                            {PAYMENT_METHODS.map(({ icon, method }) => (
                                <div className="flex items-center gap-2 text-neutral-700" key={method}>
                                    <span className="text-2xl">{icon}</span>
                                    <span>{method}</span>
                                </div>
                            ))}
                        </div>
                        <a href="/#solicitar" className="w-full inline-block px-6 py-3 bg-gradient-to-r from-primary-700 to-primary-600 text-white font-semibold rounded-lg hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition text-center">
                            Solicitar Ahora
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

function WhyUsSection() {
    return (
        <section className="py-16">
            <div className="container px-4">
                <div className="text-center mb-12">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase text-primary-700 mb-4 before:content-[''] before:block before:w-6 before:h-0.5 before:bg-primary-700 before:rounded">Por qué elegirnos</span>
                    <h2 className="text-4xl font-bold text-primary-700 mb-2">
                        La mensajería que <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-accent-400">marca la diferencia</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {WHY_US.map(({ icon, text }) => (
                        <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-lg border border-neutral-200 hover:border-primary-700 transition" key={text}>
                            <span className="text-3xl">{icon}</span>
                            <span className="text-neutral-700 font-medium">{text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

function ServiceFormSection() {
    return (
        <section className="py-20 bg-gradient-to-b from-neutral-50 to-neutral-100 border-t border-b border-neutral-200" id="solicitar">
            <div className="container px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase text-primary-700 mb-4 before:content-[''] before:block before:w-6 before:h-0.5 before:bg-primary-700 before:rounded">¿Listo para empezar?</span>
                        <h2 className="text-4xl font-bold text-primary-700 mb-4">
                            Solicita tu servicio<br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-accent-400">en segundos</span>
                        </h2>
                        <p className="text-lg text-neutral-600">
                            Nuestros conductores están listos. Completa el formulario y en minutos tendrás la confirmación de tu pedido.
                        </p>
                    </div>
                    <div>
                        <RequestForm />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Services
