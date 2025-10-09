import React from 'react'

const CTA1 = () => {
    return (
        <section className='py-16 px-6 bg-[var(--primary)]'>
            <div className='max-w-4xl mx-auto text-center'>
                <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
                    ¿Listo para comenzar tu transformación?
                </h2>
                <p className='text-lg text-white/90 mb-8 max-w-2xl mx-auto'>
                    Únete a nuestra comunidad y descubre los beneficios del yoga en un ambiente 
                    cálido y profesional. Tu primera clase es gratis.
                </p>
                <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                    <button className='bg-white text-[var(--primary)] hover:bg-gray-100 px-8 py-3 rounded-md font-semibold transition'>
                        Reservar clase gratuita
                    </button>
                    <button className='border-2 border-white text-white hover:bg-white hover:text-[var(--primary)] px-8 py-3 rounded-md font-semibold transition'>
                        Ver horarios
                    </button>
                </div>
            </div>
        </section>
    )
}

export default CTA1
