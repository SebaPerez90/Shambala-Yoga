import React from 'react'
import Image from 'next/image'
import heroImage from '@/assets/hero-3.webp'

const Hero = () => {
    return (
        <section className='relative w-full h-screen overflow-hidden'>
            {/* Fondo con imagen y ligero blur */}
            <Image
                src={heroImage}
                alt='Práctica de yoga en Shambala'
                fill
                priority
                className='opacity-80 object-cover z-0'
            />
            {/* Capa de blur progresivo usando imagen duplicada con máscara */}
            <Image
                src={heroImage}
                alt='' aria-hidden
                fill
                priority
                className='opacity-100 absolute inset-0 object-cover z-[1] pointer-events-none blur-md scale-105 [mask-image:linear-gradient(to_top,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.5)_15%,rgba(0,0,0,0)_70%)]'
            />

            {/* Capa de degradado para mejorar legibilidad y el contraste con el navbar */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/50 via-black/50 to-transparent z-[2]' />

            {/* Contenido */}
            <div className='relative z-10 h-full w-full px-6 md:px-12 flex flex-col items-center justify-center text-center'>
                <div className='w-full max-w-3xl'>
                    <h1 className='text-4xl md:text-5xl font-semibold mb-6 text-white'>
                        Encuentra tu flujo,<br />
                        equilibra tu mente.
                    </h1>
                    <p className='text-gray-100/90 text-base md:text-lg leading-7 max-w-[500px] mx-auto'>
                        Únase a nosotros para una experiencia de yoga transformadora que rejuvenecerá su mente, cuerpo y alma.
                    </p>
                </div>

                <div className='mt-16 flex flex-col sm:flex-row items-center gap-4'>
                    <button
                        className='bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-5 py-2.5 rounded-md shadow-md'
                    >
                        Reservar clase
                    </button>
                    <button className='text-white/90 hover:text-white inline-block underline underline-offset-4 decoration-white/40 hover:decoration-white transition cursor-pointer'>
                        Descubre cursos ›
                    </button>
                </div>
            </div>
        </section >
    )
}

export default Hero