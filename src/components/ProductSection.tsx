import React from 'react'
import Image from 'next/image'
import xilofonoImage from '@/assets/xilofono.png'

const ProductSection = () => {
    return (
        <section className='py-20 px-6 bg-gradient-to-br from-gray-50 to-white'>
            <div className='max-w-6xl mx-auto'>
                <div className='grid lg:grid-cols-2 gap-12 items-center'>
                    {/* Contenido de texto */}
                    <div className='order-2 lg:order-1'>
                        <div className='mb-8'>
                            <h2 className='text-4xl md:text-5xl font-semibold text-gray-900 mb-6'>
                                Descubre la magia del <span className='text-[var(--primary)]'>Xilófono aéreo</span>
                            </h2>
                            <p className='text-xl text-gray-600 leading-relaxed mb-8'>
                                El xilófono aéreo es una herramienta única que transforma tu experiencia de meditación. 
                                Su sonido envolvente te llevará a un estado de paz y bienestar profundo.
                            </p>
                        </div>

                        <div className='bg-white p-8 rounded-xl shadow-sm mb-8'>
                            <h3 className='text-2xl font-semibold text-gray-900 mb-4'>
                                Beneficios del Xilófono Aéreo
                            </h3>
                            <ul className='space-y-3'>
                                <li className='flex items-start'>
                                    <span className='text-[var(--primary)] mr-3 text-lg'>✓</span>
                                    <span className='text-gray-600 text-lg'>Sonidos terapéuticos para la relajación</span>
                                </li>
                                <li className='flex items-start'>
                                    <span className='text-[var(--primary)] mr-3 text-lg'>✓</span>
                                    <span className='text-gray-600 text-lg'>Mejora la concentración y mindfulness</span>
                                </li>
                                <li className='flex items-start'>
                                    <span className='text-[var(--primary)] mr-3 text-lg'>✓</span>
                                    <span className='text-gray-600 text-lg'>Reducción del estrés y ansiedad</span>
                                </li>
                                <li className='flex items-start'>
                                    <span className='text-[var(--primary)] mr-3 text-lg'>✓</span>
                                    <span className='text-gray-600 text-lg'>Complemento perfecto para tu práctica de yoga</span>
                                </li>
                            </ul>
                        </div>

                        <div className='flex flex-col sm:flex-row gap-4'>
                            <button className='bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-8 py-4 rounded-md font-semibold transition shadow-lg hover:shadow-xl'>
                                Comprar ahora
                            </button>
                            <button className='border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white px-8 py-4 rounded-md font-semibold transition'>
                                Ver detalles
                            </button>
                        </div>
                    </div>

                    {/* Imagen del producto */}
                    <div className='order-1 lg:order-2'>
                        <div className='relative w-96 h-96 mx-auto'>
                            {/* Contenedor con before redondeado como máscara */}
                            <div className='absolute inset-0 before:content-[""] before:absolute before:inset-0 before:bg-gradient-to-br before:from-blue-500/10 before:via-purple-500/10 before:to-pink-500/60 before:blur-lg before:rounded-full before:z-10'>
                            </div>
                            
                            {/* Image  gvyg n que sale de los márgenes */}
                            <div className='absolute inset-0 z-20 -m-8'>
                                <Image
                                    src={xilofonoImage}
                                    alt='Xilófono aéreo GANDHARVAS - Instrumento de meditación'
                                    width={600}
                                    height={400}
                                    className='w-full h-full object-cover'
                                />
                            </div>
                            
                            {/* Badge "Nuevo" con mejor contraste y espaciado */}
                            <div className='absolute -top-2 -right-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-30'>
                                Nuevo
                            </div>
                        </div>
                    </div>
                </div>

                {/* Testimonial */}
                <div className='mt-16 text-center'>
                    <div className='bg-white p-8 rounded-xl shadow-sm max-w-4xl mx-auto'>
                        <p className='text-xl text-gray-600 italic mb-4'>
                            "El xilófono aéreo ha transformado completamente mis sesiones de meditación. 
                            Los sonidos son tan relajantes que me ayudan a alcanzar un estado de calma profunda."
                        </p>
                        <p className='text-gray-500 font-semibold'>
                            - María González, Practicante de Yoga
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProductSection
