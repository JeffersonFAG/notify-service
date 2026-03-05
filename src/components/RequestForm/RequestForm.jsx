import { useState, useRef, useEffect } from 'react'
import useWhatsApp from '../../hooks/useWhatsApp.js'

const SERVICE_OPTIONS = [
    { value: '', label: 'Selecciona tipo de servicio' },
    { value: 'Mototaxi', label: 'Mototaxi' },
    { value: 'Domicilio', label: 'Domicilio / Mensajería' },
]

const PAYMENT_OPTIONS = [
    { value: '', label: 'Selecciona forma de pago' },
    { value: 'Efectivo', label: 'Efectivo' },
    { value: 'Transferencia bancaria', label: 'Transferencia bancaria' },
]

const INITIAL_STATE = {
    serviceType: '',
    pickup: '',
    dropoff: '',
    message: '',
    payment: '',
}

const inputBase = {
    background: '#0C1A38',
    border: '1px solid rgba(255,255,255,0.12)',
    color: '#E8EEF8',
    borderRadius: '12px',
}
const inputFocusStyle = {
    background: '#0F2048',
    borderColor: 'rgba(0,229,160,0.5)',
    outline: 'none',
}

function CustomSelect({ name, options, value, onChange, error, focused, onFocus, onBlur }) {
    const [open, setOpen] = useState(false)
    const ref = useRef(null)
    const listRef = useRef(null)

    const selected = options.find(o => o.value === value) || options[0]

    useEffect(() => {
        if (!open) return
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpen(false)
                onBlur()
            }
        }
        document.addEventListener('mousedown', handler)
        document.addEventListener('touchstart', handler)
        return () => {
            document.removeEventListener('mousedown', handler)
            document.removeEventListener('touchstart', handler)
        }
    }, [open, onBlur])

    // Determine if dropdown should open upward to stay in viewport
    const [openUp, setOpenUp] = useState(false)
    const toggleOpen = () => {
        if (!open && ref.current) {
            const rect = ref.current.getBoundingClientRect()
            const spaceBelow = window.innerHeight - rect.bottom
            const spaceAbove = rect.top
            setOpenUp(spaceBelow < 220 && spaceAbove > spaceBelow)
        }
        setOpen(v => !v)
        if (!open) onFocus()
        else onBlur()
    }

    const handleSelect = (val) => {
        onChange({ target: { name, value: val } })
        setOpen(false)
        onBlur()
    }

    const isFocused = focused === name
    const hasError = !!error

    const triggerStyle = {
        ...inputBase,
        ...(isFocused || open ? inputFocusStyle : {}),
        ...(hasError ? { borderColor: 'rgba(255,80,80,0.5)', background: 'rgba(255,80,80,0.05)' } : {}),
        cursor: 'pointer',
        userSelect: 'none',
    }

    return (
        <div ref={ref} style={{ position: 'relative' }}>
            <button
                type="button"
                className="w-full px-4 py-3 text-sm text-left flex items-center justify-between transition-all duration-200"
                style={triggerStyle}
                onClick={toggleOpen}
                onFocus={onFocus}
            >
                <span style={{ color: value ? '#E8EEF8' : '#6B84A0' }}>{selected.label}</span>
                <svg
                    width="16" height="16" viewBox="0 0 24 24" fill="none"
                    stroke="#6B84A0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    style={{ flexShrink: 0, transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>

            {open && (
                <ul
                    ref={listRef}
                    style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        ...(openUp ? { bottom: 'calc(100% + 4px)' } : { top: 'calc(100% + 4px)' }),
                        background: '#0C1A38',
                        border: '1px solid rgba(0,229,160,0.25)',
                        borderRadius: '12px',
                        zIndex: 9999,
                        overflow: 'hidden',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                        maxHeight: '200px',
                        overflowY: 'auto',
                    }}
                >
                    {options.map(o => (
                        <li
                            key={o.value}
                            onMouseDown={() => handleSelect(o.value)}
                            onTouchEnd={(e) => { e.preventDefault(); handleSelect(o.value) }}
                            style={{
                                padding: '12px 16px',
                                fontSize: '14px',
                                cursor: 'pointer',
                                color: o.value === value ? '#00E5A0' : o.value === '' ? '#6B84A0' : '#E8EEF8',
                                background: o.value === value ? 'rgba(0,229,160,0.1)' : 'transparent',
                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                transition: 'background 0.15s',
                            }}
                            onMouseEnter={e => { if (o.value !== value) e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                            onMouseLeave={e => { if (o.value !== value) e.currentTarget.style.background = 'transparent' }}
                        >
                            {o.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

function RequestForm() {
    const [formData, setFormData] = useState(INITIAL_STATE)
    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const [focused, setFocused] = useState(null)
    const { sendToWhatsApp } = useWhatsApp()

    const validate = () => {
        const newErrors = {}
        if (!formData.serviceType) newErrors.serviceType = 'Selecciona un tipo de servicio'
        if (!formData.pickup.trim()) newErrors.pickup = 'La dirección de recogida es obligatoria'
        if (!formData.dropoff.trim()) newErrors.dropoff = 'La dirección de llegada es obligatoria'
        if (!formData.payment) newErrors.payment = 'Selecciona una forma de pago'
        return newErrors
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const validationErrors = validate()
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }
        sendToWhatsApp(formData)
        setSubmitted(true)
        setTimeout(() => {
            setFormData(INITIAL_STATE)
            setSubmitted(false)
        }, 4000)
    }

    const fieldStyle = (name) => ({
        ...inputBase,
        ...(focused === name ? inputFocusStyle : {}),
        ...(errors[name] ? { borderColor: 'rgba(255,80,80,0.5)', background: 'rgba(255,80,80,0.05)' } : {}),
    })

    if (submitted) {
        return (
            <div className="rounded-2xl p-10 text-center" style={{ background: 'rgba(0,229,160,0.06)', border: '1px solid rgba(0,229,160,0.2)' }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 glow-brand"
                    style={{ background: 'linear-gradient(135deg, #00E5A0, #4DA6FF)' }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#040D1F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">¡Solicitud enviada!</h3>
                <p className="text-sm" style={{ color: '#6B84A0' }}>
                    Estás siendo redirigido a WhatsApp. Un conductor confirmará tu pedido en minutos.
                </p>
            </div>
        )
    }

    return (
        <form
            className="rounded-2xl overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}
            onSubmit={handleSubmit}
            noValidate
        >
            {/* Header */}
            <div className="px-7 py-5" style={{ background: 'rgba(0,229,160,0.06)', borderBottom: '1px solid rgba(0,229,160,0.15)' }}>
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, #00E5A0, #4DA6FF)' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#040D1F">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm leading-tight">Solicita tu servicio ahora</p>
                        <p className="text-xs mt-0.5" style={{ color: '#6B84A0' }}>Gratis · Sin registro · Respuesta inmediata</p>
                    </div>
                </div>
            </div>

            {/* Fields */}
            <div className="px-7 py-6 space-y-4">
                {/* Service */}
                <FieldWrapper label="Tipo de Servicio" error={errors.serviceType} required>
                    <CustomSelect
                        name="serviceType"
                        options={SERVICE_OPTIONS}
                        value={formData.serviceType}
                        onChange={handleChange}
                        error={errors.serviceType}
                        focused={focused}
                        onFocus={() => setFocused('serviceType')}
                        onBlur={() => setFocused(null)}
                    />
                </FieldWrapper>

                {/* Pickup */}
                <FieldWrapper label="Dirección de Recogida" error={errors.pickup} required>
                    <input
                        id="pickup" name="pickup" type="text"
                        placeholder="Ej: Calle 45 #12-30, Barrio Centro"
                        className="w-full px-4 py-3 text-sm transition-all duration-200"
                        style={fieldStyle('pickup')}
                        value={formData.pickup}
                        onChange={handleChange}
                        onFocus={() => setFocused('pickup')}
                        onBlur={() => setFocused(null)}
                    />
                </FieldWrapper>

                {/* Dropoff */}
                <FieldWrapper label="Dirección de Llegada" error={errors.dropoff} required>
                    <input
                        id="dropoff" name="dropoff" type="text"
                        placeholder="Ej: Carrera 8 #55-20, Torre Empresarial"
                        className="w-full px-4 py-3 text-sm transition-all duration-200"
                        style={fieldStyle('dropoff')}
                        value={formData.dropoff}
                        onChange={handleChange}
                        onFocus={() => setFocused('dropoff')}
                        onBlur={() => setFocused(null)}
                    />
                </FieldWrapper>

                {/* Payment */}
                <FieldWrapper label="Forma de Pago" error={errors.payment} required>
                    <CustomSelect
                        name="payment"
                        options={PAYMENT_OPTIONS}
                        value={formData.payment}
                        onChange={handleChange}
                        error={errors.payment}
                        focused={focused}
                        onFocus={() => setFocused('payment')}
                        onBlur={() => setFocused(null)}
                    />
                </FieldWrapper>

                {/* Message */}
                <FieldWrapper label="Mensaje Adicional" optional>
                    <textarea
                        id="message" name="message"
                        className="w-full px-4 py-3 text-sm transition-all duration-200 resize-none"
                        style={fieldStyle('message')}
                        placeholder="Instrucciones especiales, descripción del paquete..."
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused(null)}
                        rows={3}
                    />
                </FieldWrapper>
            </div>

            {/* Submit */}
            <div className="px-7 pb-7">
                <button
                    type="submit"
                    className="w-full py-4 rounded-xl font-bold text-[#040D1F] flex items-center justify-center gap-3 text-base transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                    style={{ background: 'linear-gradient(135deg, #00E5A0, #00C98A)', boxShadow: '0 8px 24px rgba(0,229,160,0.25)' }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    Enviar por WhatsApp
                </button>

                <div className="mt-4 flex items-center justify-center gap-5 text-xs" style={{ color: '#6B84A0' }}>
                    <span className="flex items-center gap-1.5">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                        </svg>
                        Datos protegidos
                    </span>
                    <span className="flex items-center gap-1.5">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                        Sin registro
                    </span>
                    <span className="flex items-center gap-1.5">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                        </svg>
                        Respuesta rápida
                    </span>
                </div>
            </div>
        </form>
    )
}

function FieldWrapper({ label, children, error, required, optional }) {
    return (
        <div>
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: '#A8BAD0' }}>
                {label}
                {required && <span className="ml-1" style={{ color: '#00E5A0' }}>*</span>}
                {optional && <span className="ml-1 font-normal normal-case" style={{ color: '#6B84A0' }}>(opcional)</span>}
            </label>
            {children}
            {error && (
                <p className="text-xs mt-1.5 flex items-center gap-1" style={{ color: '#FF6B6B' }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1-7v2h2v-2h-2zm0-8v6h2V7h-2z"/></svg>
                    {error}
                </p>
            )}
        </div>
    )
}

export default RequestForm
