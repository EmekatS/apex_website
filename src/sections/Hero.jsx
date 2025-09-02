import React from 'react'
import { hero_content } from '../constants'
import Button from '../components/Button'
import { HeroImg, Collage } from '../assets/images'

const Hero = () => {
  return (
    <>
    <section className='flex justify-between items-center hero space-x-8 max-sm:flex-col max-sm:space-y-10 max-sm:h-full max-sm:py-10'>
        <div className='flex flex-col w-1/3 space-y-14 h-full justify-center max-sm:w-full'>
            <div className='flex flex-col space-y-5 max-sm:w-full'>
                <h1 className='font-bold text-4xl max-sm:text-3xl'>{hero_content.hero_heading}</h1>
                <p className='text-[var(--t)]'>{hero_content.hero_para}</p>
                <Button btnContext={hero_content.hero_btn} />
            </div>
            <div className='flex w-full justify-between items-center'>
                <img src={Collage} alt="Images" className='max-w-[70px] max-sm:hidden' />
                <div>
                    <h1 className='font-semibold'>2,291</h1>
                    <p>Happy Customers</p>
                </div>
                <div className='h-[30px] w-0.5 bg-[#1B1C20] rounded-3xl'></div>
                <div>
                    <h1 className='font-semibold'>4.8/5</h1>
                    <p>⭐⭐⭐⭐Ratings</p>
                </div>
            </div>
        </div>
        <div className='w-2/3 h-full flex justify-center items-center'>
            <img src={HeroImg} alt="Image" className='max-w-[450px] max-sm:max-w-[250px]' />
        </div>
    </section>
    </>
  )
}

export default Hero