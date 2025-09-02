import React from 'react'
import { third } from '../constants'
import Button from '../components/Button'
import { SellImg } from '../assets/images'

const Third = () => {
  return (
    <>
    <section className='flex h-[500px] justify-between items-center max-sm:flex-col-reverse max-sm:h-full max-sm:py-10 max-sm:gap-10'>
        <div className='w-1/3 h-full flex-col flex space-y-8 justify-center max-sm:w-full'>
            <h1 className='font-bold text-3xl max-sm:textxl'>{third.third_heading}</h1>
            <p className=''>{third.third_para}</p>
            <Button btnContext={third.third_btn} />
        </div>
        <div className='w-2/4 h-full flex justify-center items-center max-sm:w-full'>
            <img src={SellImg} alt="Image" />
        </div>
    </section>
    </>
  )
}

export default Third