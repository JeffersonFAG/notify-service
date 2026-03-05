import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import LogoIcon from '../icons/LogoIcon.jsx'

const NAV_LINKS = [
    { to: '/', label: 'Inicio' },
    { to: '/nosotros', label: 'Nosotros' },
    { to: '/servicios', label: 'Servicios' },
]

function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        if (!menuOpen) return
        const handler = (e) => {
            if (!e.target.closest('.navbar')) setMenuOpen(false)
        }
        document.addEventListener('click', handler)
        return () => document.removeEventListener('click', handler)
    }, [menuOpen])

    return (
        <nav className={`navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled
                ? 'bg-[#040D1F]/95 backdrop-blur-xl border-b border-white/8 shadow-lg shadow-black/40'
                : 'bg-[#040D1F]/60 backdrop-blur-sm'
        }`}>
            <div className="container mx-auto px-4 flex items-center justify-between h-16">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" onClick={() => setMenuOpen(false)}>
                    {/* <LogoIcon /> */}
                    <span className="font-bold text-xl text-white tracking-tight">
                        Moto <span className="gradient-brand">Upar</span>
                    </span>
                </Link>

                {/* Desktop nav */}
                <ul className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map(({ to, label }) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                        isActive
                                            ? 'text-[#00E5A0] bg-[#00E5A0]/10'
                                            : 'text-[#A8BAD0] hover:text-white hover:bg-white/6'
                                    }`
                                }
                                end={to === '/'}
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Desktop CTA */}
                <a
                    href="/#solicitar"
                    className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-[#040D1F] bg-[#00E5A0] hover:bg-[#00C98A] transition-all duration-200 shadow-lg shadow-[#00E5A0]/20 hover:shadow-[#00E5A0]/35 hover:-translate-y-0.5 active:translate-y-0"
                >
                    Solicitar ahora
                </a>

                {/* Hamburger */}
                <button
                    className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-lg hover:bg-white/8 transition gap-1.5"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-label="Abrir menú"
                >
                    <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                    <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                    <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                </button>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden border-t border-white/8 bg-[#040D1F]/98 backdrop-blur-xl px-4 py-4 flex flex-col gap-1">
                    {NAV_LINKS.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                `block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                    isActive
                                        ? 'text-[#00E5A0] bg-[#00E5A0]/10 font-semibold'
                                        : 'text-[#A8BAD0] hover:text-white hover:bg-white/6'
                                }`
                            }
                            onClick={() => setMenuOpen(false)}
                            end={to === '/'}
                        >
                            {label}
                        </NavLink>
                    ))}
                    <a
                        href="/#solicitar"
                        className="mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-[#00E5A0] text-[#040D1F] rounded-xl text-sm font-bold hover:bg-[#00C98A] transition"
                        onClick={() => setMenuOpen(false)}
                    >
                        Solicitar Servicio
                    </a>
                </div>
            )}
        </nav>
    )
}

export default Navbar
