import React from 'react'

const CTA2 = () => {
    return (
        <section className='py-16 px-6 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]'>
            <div className='max-w-4xl mx-auto text-center'>
                <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
                    Comienza tu práctica hoy
                </h2>
                <p className='text-lg text-white/90 mb-8 max-w-2xl mx-auto'>
                    Reserva tu primera clase gratuita y experimenta los beneficios del yoga 
                    en un ambiente profesional y acogedor.
                </p>
                <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                    <button className='bg-white text-[var(--primary)] hover:bg-gray-100 px-8 py-3 rounded-md font-semibold transition shadow-lg'>
                        Reservar ahora
                    </button>
                    <button className='border-2 border-white text-white hover:bg-white hover:text-[var(--primary)] px-8 py-3 rounded-md font-semibold transition'>
                        Llamar al estudio
                    </button>
                </div>
                <div className='mt-8 text-white/80 text-sm'>
                    <p>📞 +54 11 1234-5678 | 📧 info@shambalayoga.com</p>
                </div>
            </div>
        </section>
    )
}

export default CTA2
