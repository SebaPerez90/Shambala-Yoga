import React from 'react'
import Image from 'next/image'
import instructorImage from '@/assets/instructor.webp'

const InstructorSection = () => {
    return (
        <section className='py-40 px-6 bg-gray-50'>
            <div className='max-w-6xl mx-auto'>
                <div className='text-center mb-16'>
                    <h2 className='text-4xl md:text-5xl font-semibold text-gray-900 mb-6'>
                        Conoce a tu instructora
                    </h2>
                    <p className='text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto'>
                        Una profesional dedicada con años de experiencia guiando tu práctica de yoga
                    </p>
                </div>

                <div className='grid lg:grid-cols-2 gap-12 items-center h-[700px]'>
                    {/* Imagen del instructor */}
                    <div className='order-2 lg:order-1 h-full overflow-hidden rounded-3xl shadow-2xl '>
                            <Image
                                src={instructorImage}
                                alt='Ana Martínez - Instructora de Yoga'
                                width={300}
                                height={300}
                                className='size-full object-cover'
                            />
                    </div>

                    {/* Información del instructor */}
                    <div className='order-1 lg:order-2 h-full px-8 py-16 flex flex-col justify-between'>
                            <div className='mb-6'>
                                <h3 className='text-3xl font-bold text-gray-900 mb-2'>
                                    Ana Martínez
                                </h3>
                                <p className='text-xl text-blue-600 font-semibold mb-4'>
                                    Instructora Certificada & Fundadora
                                </p>
                                <p className='text-lg text-gray-600 leading-relaxed'>
                                    Con más de 8 años de experiencia en yoga, Ana combina técnicas tradicionales 
                                    con metodologías modernas para crear una experiencia transformadora.
                                </p>
                            </div>

                            <div className='grid md:grid-cols-2 gap-6 mb-8'>
                                <div>
                                    <h4 className='text-lg font-semibold text-gray-900 mb-3'>
                                        Atributos clave
                                    </h4>
                                    <ul className='space-y-2 text-gray-600'>
                                        <li>• RYT-500 (Yoga Alliance)</li>
                                        <li>• 8+ años de experiencia</li>
                                        <li>• Especialista en Vinyasa</li>
                                        <li>• Enfoque terapéutico</li>
                                    </ul>
                                </div>
                                
                                <div>
                                    <h4 className='text-lg font-semibold text-gray-900 mb-3'>
                                        Especialidades
                                    </h4>
                                    <ul className='space-y-2 text-gray-600'>
                                        <li>• Yoga para principiantes</li>
                                        <li>• Meditación guiada</li>
                                        <li>• Alineación postural</li>
                                        <li>• Reducción de estrés</li>
                                    </ul>
                                </div>
                            </div>


                            <div className='flex flex-col sm:flex-row gap-4'>
                                <button className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition cursor-pointer'>
                                    Reservar clase
                                </button>
                                <button className='border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-lg font-semibold transitio cursor-pointer'>
                                    Ver horarios
                                </button>
                            </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default InstructorSection
