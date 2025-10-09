import React from 'react'
import Link from 'next/link'

const Footer = () => {
    return (
        <footer className='bg-gray-900 text-white'>
            <div className='max-w-6xl mx-auto px-6 py-12'>
                <div className='grid md:grid-cols-4 gap-8'>
                    {/* Logo y descripción */}
                    <div className='md:col-span-2'>
                        <h3 className='text-2xl font-bold mb-4'>Shambala Yoga</h3>
                        <p className='text-gray-300 mb-6 max-w-md'>
                            Tu espacio de bienestar integral. Clases de yoga para todos los niveles 
                            en un ambiente cálido y profesional.
                        </p>
                        <div className='space-y-2 text-gray-300'>
                            <p>📍 Av. Corrientes 1234, Palermo</p>
                            <p>📞 +54 11 1234-5678</p>
                            <p>📧 info@shambalayoga.com</p>
                        </div>
                    </div>

                    {/* Enlaces rápidos */}
                    <div>
                        <h4 className='text-lg font-semibold mb-4'>Enlaces</h4>
                        <ul className='space-y-2'>
                            <li><Link href="/" className='text-gray-300 hover:text-white transition'>Inicio</Link></li>
                            <li><Link href="/clases" className='text-gray-300 hover:text-white transition'>Clases</Link></li>
                            <li><Link href="/talleres" className='text-gray-300 hover:text-white transition'>Talleres</Link></li>
                            <li><Link href="/horarios" className='text-gray-300 hover:text-white transition'>Horarios</Link></li>
                            <li><Link href="/contacto" className='text-gray-300 hover:text-white transition'>Contacto</Link></li>
                        </ul>
                    </div>

                    {/* Horarios */}
                    <div>
                        <h4 className='text-lg font-semibold mb-4'>Horarios</h4>
                        <div className='text-gray-300 space-y-1 text-sm'>
                            <p>Lun - Vie: 7:00 - 21:00</p>
                            <p>Sáb: 8:00 - 18:00</p>
                            <p>Dom: 9:00 - 16:00</p>
                        </div>
                    </div>
                </div>

                {/* CTA final */}
                <div className='border-t border-gray-700 mt-8 pt-8'>
                    <div className='text-center'>
                        <h4 className='text-xl font-semibold mb-4'>
                            ¿Listo para tu primera clase?
                        </h4>
                        <p className='text-gray-300 mb-6'>
                            Reserva tu clase gratuita y descubre los beneficios del yoga
                        </p>
                        <button className='bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-8 py-3 rounded-md font-semibold transition'>
                            Reservar clase gratuita
                        </button>
                    </div>
                </div>

                {/* Copyright */}
                <div className='border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm'>
                    <p>&copy; 2024 Shambala Yoga. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
