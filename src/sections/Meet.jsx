import React from 'react'
import { Second } from '../assets/images'
import { about } from '../constants'

const Meet = () => {
  return (
    <>
    <section className='h-fit flex !py-15 justify-center items-center space-y-8 bg-[#F8F8FA] w-full max-sm:flex-col'>
        <div className='w-2/4 max-sm:w-full h-full flex justify-center items-center'>
            <img src={Second} alt="Image" />
        </div>
        <div className='max-w-[400px] space-y-8'>
            <h1 className='font-bold text-3xl max-sm:text-2xl'>{about.about_heading}</h1>
            <div className='space-y-5'>
                <p>{about.about_para1}</p>
                <p>{about.about_para2}</p>
            </div>
        </div>
    </section>
    </>
  )
}

export default Meet