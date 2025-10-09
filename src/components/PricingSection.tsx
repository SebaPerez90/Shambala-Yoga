import React from 'react'

const PricingSection = () => {
    const plans = [
        {
            name: "Clase Individual",
            price: "$15",
            period: "por clase",
            description: "Perfecto para probar nuestras clases",
            features: [
                "1 clase de yoga",
                "Materiales incluidos",
                "Acceso a vestuarios",
                "Cancelación hasta 2h antes"
            ],
            popular: false,
            cta: "Reservar clase"
        },
        {
            name: "Paquete 5 Clases",
            price: "$65",
            period: "5 clases",
            originalPrice: "$75",
            description: "Ideal para una práctica regular",
            features: [
                "5 clases de yoga",
                "Válido por 2 meses",
                "Materiales incluidos",
                "Acceso a vestuarios",
                "Descuento del 13%"
            ],
            popular: true,
            cta: "Comprar paquete"
        },
        {
            name: "Membresía Mensual",
            price: "$89",
            period: "por mes",
            description: "Acceso ilimitado a todas las clases",
            features: [
                "Clases ilimitadas",
                "Todos los estilos de yoga",
                "Materiales incluidos",
                "Acceso a vestuarios",
                "Talleres especiales",
                "Descuento en productos"
            ],
            popular: false,
            cta: "Activar membresía"
        }
    ]

    return (
        <section className='py-20 px-6 bg-white'>
            <div className='max-w-6xl mx-auto'>
                <div className='text-center mb-16'>
                    <h2 className='text-4xl md:text-5xl font-semibold text-gray-900 mb-6'>
                        Nuestros planes
                    </h2>
                    <p className='text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto'>
                        Elige el plan que mejor se adapte a tu práctica de yoga. 
                        Todos incluyen materiales y acceso a nuestras instalaciones.
                    </p>
                </div>

                <div className='grid md:grid-cols-3 gap-8'>
                    {plans.map((plan, index) => (
                        <div 
                            key={index} 
                            className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                                plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''
                            }`}
                        >
                            {plan.popular && (
                                <div className='absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold'>
                                    Más popular
                                </div>
                            )}
                            
                            <div className='p-8'>
                                <div className='text-center mb-8'>
                                    <h3 className='text-2xl font-bold text-gray-900 mb-2'>
                                        {plan.name}
                                    </h3>
                                    <p className='text-gray-600 mb-4'>
                                        {plan.description}
                                    </p>
                                    <div className='mb-4'>
                                        <span className='text-4xl font-bold text-gray-900'>
                                            {plan.price}
                                        </span>
                                        <span className='text-gray-600 ml-2'>
                                            {plan.period}
                                        </span>
                                        {plan.originalPrice && (
                                            <div className='text-sm text-gray-500 line-through mt-1'>
                                                {plan.originalPrice}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <ul className='space-y-3 mb-8'>
                                    {plan.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className='flex items-start'>
                                            <span className='text-green-500 mr-3 text-lg'>✓</span>
                                            <span className='text-gray-600'>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button 
                                    className={`w-full py-3 px-6 rounded-lg font-semibold transition ${
                                        plan.popular 
                                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700' 
                                            : 'bg-gray-900 text-white hover:bg-gray-800'
                                    }`}
                                >
                                    {plan.cta}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Garantía */}
                <div className='text-center mt-16'>
                    <div className='bg-gray-50 p-8 rounded-xl max-w-4xl mx-auto'>
                        <h3 className='text-2xl font-semibold text-gray-900 mb-4'>
                            Garantía de satisfacción
                        </h3>
                        <p className='text-lg text-gray-600 mb-6'>
                            Si no estás completamente satisfecho con tu primera clase, 
                            te devolvemos el dinero sin preguntas.
                        </p>
                        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                            <button className='bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition'>
                                Reservar clase gratuita
                            </button>
                            <button className='border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg font-semibold transition'>
                                Ver horarios
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PricingSection
