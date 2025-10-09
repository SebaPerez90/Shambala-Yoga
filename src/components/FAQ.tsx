'use client'

import React, { useState } from 'react'

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    const faqs = [
        {
            question: "¿Necesito experiencia previa en yoga?",
            answer: "No, nuestras clases están diseñadas para todos los niveles. Tenemos clases específicas para principiantes donde te enseñamos las bases paso a paso."
        },
        {
            question: "¿Qué debo traer a la clase?",
            answer: "Solo necesitas ropa cómoda. Nosotros proporcionamos las esterillas y todos los materiales necesarios. También tenemos vestuarios y duchas disponibles."
        },
        {
            question: "¿Cuánto duran las clases?",
            answer: "La mayoría de nuestras clases duran 60 minutos. También ofrecemos clases de 45 minutos para principiantes y sesiones de 90 minutos para niveles avanzados."
        },
        {
            question: "¿Puedo cancelar o reprogramar mi reserva?",
            answer: "Sí, puedes cancelar o reprogramar tu clase hasta 2 horas antes del inicio sin costo adicional. Las cancelaciones tardías pueden tener un cargo mínimo."
        },
        {
            question: "¿Ofrecen clases online?",
            answer: "Sí, tenemos clases virtuales en vivo y grabadas disponibles. También ofrecemos paquetes híbridos que combinan clases presenciales y online."
        },
        {
            question: "¿Hay descuentos por paquetes de clases?",
            answer: "Sí, ofrecemos descuentos por compra de paquetes de 5, 10 y 20 clases. También tenemos membresías mensuales con acceso ilimitado a clases grupales."
        }
    ]

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <section className='py-20 px-6 bg-white'>
            <div className='max-w-4xl mx-auto'>
                <div className='text-center mb-16'>
                    <h2 className='text-4xl md:text-5xl font-semibold text-gray-900 mb-6'>
                        Preguntas frecuentes
                    </h2>
                    <p className='text-xl text-gray-600 leading-relaxed'>
                        Resolvemos las dudas más comunes sobre nuestras clases y servicios
                    </p>
                </div>

                <div className='space-y-4'>
                    {faqs.map((faq, index) => (
                        <div key={index} className='border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition'>
                            <button
                                className='w-full text-left p-8 flex justify-between items-center hover:bg-gray-50 transition'
                                onClick={() => toggleFAQ(index)}
                            >
                                <h3 className='text-xl font-semibold text-gray-900 pr-4'>
                                    {faq.question}
                                </h3>
                                <span className={`text-2xl text-gray-400 transition-transform ${openIndex === index ? 'rotate-45' : ''}`}>
                                    +
                                </span>
                            </button>
                            {openIndex === index && (
                                <div className='px-8 pb-8'>
                                    <p className='text-gray-600 leading-relaxed text-lg'>
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className='text-center mt-16'>
                    <p className='text-gray-600 mb-6 text-lg'>
                        ¿Tienes más preguntas?
                    </p>
                    <button className='text-[var(--primary)] hover:text-[var(--primary-hover)] font-semibold underline text-lg'>
                        Contáctanos
                    </button>
                </div>
            </div>
        </section>
    )
}

export default FAQ
