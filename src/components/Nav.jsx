import React, { useState } from 'react'
import { nav_buytton, nav_links } from '../constants'
import Button from './Button'
import { Logo } from '../assets/images'
import { Menu, X } from 'lucide-react'

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <>
    <header className='flex justify-between px-26 py-4 w-full items-center max-sm:px-6 relative'>
        <img src={Logo} alt="Logo" />
        <nav className='flex space-x-5 max-sm:hidden'>
            {nav_links.map((link, index) => (
                <a href="#" key={index} className='transition-all duration-300 hover:text-[var(--p)]'>{link.title}</a>
            ))}
        </nav>
        <div className='flex items-center space-x-5 max-sm:hidden'>
            <a href="#" className='transition-all duration-300 hover:text-[var(--p)]'>Login</a>
            <Button btnContext={nav_buytton.title} />
        </div>
        <div className='md:hidden' onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
        </div>
    </header>
    <div className={`${isOpen ? "h-[200px] py-4" : "max-h-0"} flex flex-col bg-[var(--p)] text-white space-y-2 w-full px-6 transition-all absolute top-[70px] duration-500 md:hidden`}>
        {nav_links.map((link, index) => (
                <a href="#" key={index} className={`${isOpen ? "block" : "hidden"}`}>{link.title}</a>
            ))}
    </div>
    </>
  )
}

export default Nav