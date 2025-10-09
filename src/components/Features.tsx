import React from 'react'

const Features = () => {
    const features = [
        {
            title: "Clases de Vinyasa",
            description: "Flujo dinámico que conecta movimiento y respiración para fortalecer y flexibilizar tu cuerpo.",
            icon: "🌊"
        },
        {
            title: "Hatha Yoga",
            description: "Práctica más pausada enfocada en posturas estáticas para desarrollar fuerza y concentración.",
            icon: "🧘"
        },
        {
            title: "Yin Yoga",
            description: "Posturas pasivas mantenidas por tiempo prolongado para liberar tensión y calmar la mente.",
            icon: "🌙"
        },
        {
            title: "Meditación Guiada",
            description: "Técnicas de mindfulness y respiración para reducir estrés y mejorar el bienestar mental.",
            icon: "🧠"
        },
        {
            title: "Talleres Especializados",
            description: "Sesiones temáticas sobre alineación, filosofía del yoga y técnicas avanzadas.",
            icon: "✨"
        },
        {
            title: "Clases Privadas",
            description: "Atención personalizada adaptada a tus necesidades específicas y objetivos.",
            icon: "👤"
        }
    ]

    return (
        <section className='py-20 px-6 bg-gray-50'>
            <div className='max-w-6xl mx-auto'>
                <div className='text-center mb-16'>
                    <h2 className='text-4xl md:text-5xl font-semibold text-gray-900 mb-6'>
                        Nuestras clases
                    </h2>
                    <p className='text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
                        Ofrecemos una variedad de estilos de yoga para adaptarse a todos los niveles y necesidades
                    </p>
                </div>

                <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {features.map((feature, index) => (
                        <div key={index} className='bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1'>
                            <div className='text-5xl mb-6'>{feature.icon}</div>
                            <h3 className='text-2xl font-semibold text-gray-900 mb-4'>
                                {feature.title}
                            </h3>
                            <p className='text-gray-600 leading-relaxed text-lg'>
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className='text-center mt-16'>
                    <button className='bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-8 py-4 rounded-md font-semibold transition shadow-lg hover:shadow-xl'>
                        Ver todas las clases
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Features
