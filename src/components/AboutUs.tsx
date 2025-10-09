import React from 'react'

const AboutUs = () => {
    return (
        <section className='py-20 px-6 bg-white'>
            <div className='max-w-6xl mx-auto'>
                <div className='text-center mb-16'>
                    <h2 className='text-4xl md:text-5xl font-semibold text-gray-900 mb-6'>
                        Sobre Shambala Yoga
                    </h2>
                    <p className='text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
                        Un espacio dedicado al bienestar integral donde cada práctica es un paso hacia el equilibrio
                    </p>
                </div>

                <div className='grid md:grid-cols-2 gap-12 items-center'>
                    <div>
                        <h3 className='text-2xl font-semibold text-gray-900 mb-6'>
                            Nuestra filosofía
                        </h3>
                        <p className='text-gray-600 mb-6 leading-relaxed'>
                            En Shambala Yoga creemos que el yoga es más que ejercicio físico. Es una práctica 
                            transformadora que conecta mente, cuerpo y espíritu. Nuestro enfoque holístico 
                            combina técnicas tradicionales con metodologías modernas para crear una experiencia 
                            única de bienestar.
                        </p>
                        <p className='text-gray-600 leading-relaxed'>
                            Cada clase está diseñada para adaptarse a todos los niveles, desde principiantes 
                            hasta practicantes avanzados, creando un ambiente inclusivo y acogedor.
                        </p>
                    </div>

                    <div className='bg-gray-50 p-8 rounded-xl shadow-sm'>
                        <h4 className='text-2xl font-semibold text-gray-900 mb-6'>
                            ¿Por qué elegirnos?
                        </h4>
                        <ul className='space-y-4'>
                            <li className='flex items-start'>
                                <span className='text-[var(--primary)] mr-3 text-lg'>✓</span>
                                <span className='text-gray-600 text-lg'>Clases reducidas (máximo 12 personas)</span>
                            </li>
                            <li className='flex items-start'>
                                <span className='text-[var(--primary)] mr-3 text-lg'>✓</span>
                                <span className='text-gray-600 text-lg'>Profesores certificados y experimentados</span>
                            </li>
                            <li className='flex items-start'>
                                <span className='text-[var(--primary)] mr-3 text-lg'>✓</span>
                                <span className='text-gray-600 text-lg'>Ambiente tranquilo y relajante</span>
                            </li>
                            <li className='flex items-start'>
                                <span className='text-[var(--primary)] mr-3 text-lg'>✓</span>
                                <span className='text-gray-600 text-lg'>Flexibilidad de horarios</span>
                            </li>
                            <li className='flex items-start'>
                                <span className='text-[var(--primary)] mr-3 text-lg'>✓</span>
                                <span className='text-gray-600 text-lg'>Materiales incluidos</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutUs
