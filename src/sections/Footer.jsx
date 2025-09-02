import React from 'react'
import { footer, footerDocs, footerLinks } from '../constants'
import Button from '../components/Button'
import { Logo } from '../assets/images'
import { Bird, Menu, Theater, X } from 'lucide-react'

const Footer = () => {
  return (
    <>
    <section className='bg-[#F8F8FA] flex flex-col justify-center items-center w-full space-y-20'>
        <div className='flex flex-col justify-center items-center space-y-10 py-10 px-10 max-sm:px-0'>
            <h1 className='text-4xl font-bold max-w-[500px] text-center max-sm:text-2xl'>{footer.footer_text}</h1>
            <Button btnContext={footer.footer_btn} />
        </div>
        <div className='w-full flex flex-col'>
            <div className='justify-between items-center flex py-6 max-sm:flex-col max-sm:justify-center max-sm: space-y-10'>
                <div className='flex justify-between items-center'>
                    <img src={Logo} alt="Logo" />
                </div>
                <nav className='space-x-10'>
                    {footerLinks.map((link, index) => (
                        <a href="#" key={index} className='transition-all duration-300 hover:text-[var(--p)] font-semibold'>{link.title}</a>
                    ))}
                </nav>
                <div className='flex space-x-6'>
                    <a href="#"><X size={20} color='#fa8e0a' strokeWidth={3}/></a>
                    <a href="#"><Bird size={20} color='#fa8e0a' strokeWidth={3}/></a>
                    <a href="#"><Menu size={20} color='#fa8e0a' strokeWidth={3}/></a>
                    <a href="#"><Theater size={20} color='#fa8e0a' strokeWidth={3}/></a>
                </div>
            </div>
            <div className='w-full flex justify-between items-center py-6 border-t-1 border-[#D4D4D8] max-sm:flex-col max-sm:items-center max-sm:space-y-4'>
                <p>@ Copyright 2022, All Rights Reserved</p>
                <nav className='max-sm:flex max-sm:justify-between max-sm:w-full'>
                    {footerDocs.map((doc, index) => (
                        <a href="#" key={index} className='transition-all duration-300 text-[var(--t)] hover:text-[var(--p)] mr-5'>{doc.title}</a>
                    ))}
                </nav>
            </div>
        </div>
    </section>
    </>
  )
}

export default Footer