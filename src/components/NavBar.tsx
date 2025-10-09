import Link from 'next/link'
import React from 'react'
import heroImage from '@/assets/logo.svg'
import Image from 'next/image'

const NavBar = () => {
    return (
        <header className='flex justify-between items-center p-4 w-full'>
            <Image
                src={heroImage}
                alt='Shambala yoga logo'
                priority
            />
            <nav className='flex gap-4'>
                <Link href="/" className='hover:opacity-70 duration-150'>Inicio</Link>
                <Link href="/" className='hover:opacity-70 duration-150'>Clases</Link>
                <Link href="/" className='hover:opacity-70 duration-150'>Talleres</Link>
                <Link href="/" className='hover:opacity-70 duration-150'>Contacto</Link>
            </nav>
            <button
                className='bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-4 py-2 rounded-md'
            >Hacer reserva</button>
        </header>
    )
}

export default NavBar