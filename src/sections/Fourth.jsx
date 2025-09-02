import React from 'react'
import { Orders } from '../assets/images'
import { fourth } from '../constants'

const Fourth = () => {
  return (
    <>
    <section className='flex justify-between items-center bg-[#F8F8FA] h-[450px] max-sm:flex-col max-sm:space-y-10 max-sm:h-full max-sm:py-10'>
        <div className='w-2/4 h-full flex flex-col justify-center items-center max-sm:w-full'>
            <img src={Orders} alt="Image" className='w-[370px]' />
        </div>
        <div className='flex flex-col w-2/4 justify-center items-start space-y-5 max-sm:w-full'>
            <div className='space-y-5'>
                <h1 className='text-3xl font-bold max-w-[300px]'>{fourth.fourth_heading}</h1>
                <p className='max-w-[350px]'>{fourth.fourth_para}</p>
            </div>
            <div className='flex space-x-10'>
                <div className='flex space-x-3 items-center'>
                    <h1 className='font-semibold text-xl'>4.3k+</h1>
                    <p className='max-w-[100px]'>Website's Powering</p>
                </div>
                <div className='flex space-x-3 items-center'>
                    <h1 className='font-semibold text-xl'>7M+</h1>
                    <p className='max-w-[80px]'>Chats in last 2022</p>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Fourth