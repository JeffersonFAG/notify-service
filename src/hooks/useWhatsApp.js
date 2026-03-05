// Hook personalizado para manejar el envío de mensajes por WhatsApp

const useWhatsApp = () => {
    // Número de teléfono del negocio en formato internacional
    const BUSINESS_PHONE = '573022972368' // Colombia +57

    const sendToWhatsApp = (formData) => {
        try {
            const { serviceType, pickup, dropoff, message, payment } = formData

            // Construir el mensaje formateado para WhatsApp
            const whatsappMessage = `
*Solicitud de Servicio de Mensajería*

*Tipo de Servicio:* ${serviceType}
*Dirección de Recogida:* ${pickup}
*Dirección de Llegada:* ${dropoff}
*Forma de Pago:* ${payment}
${message ? `*Nota Adicional:* ${message}` : ''}
            `.trim()

            // Codificar el mensaje para URL
            const encodedMessage = encodeURIComponent(whatsappMessage)

            // Crear URL de WhatsApp
            const whatsappUrl = `https://wa.me/${BUSINESS_PHONE}?text=${encodedMessage}`

            // Abrir en nueva pestaña
            window.open(whatsappUrl, '_blank')
        } catch (error) {
            console.error('Error al enviar mensaje a WhatsApp:', error)
        }
    }

    return { sendToWhatsApp }
}

export default useWhatsApp
