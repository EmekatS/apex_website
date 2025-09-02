import React from 'react'
import { testimonials } from '../constants'

const Testimonial = () => {
  return (
    <>
    <section className='h-fit !py-15 flex flex-col justify-center items-center space-y-8 max-sm:py-6 bg-[var(--p)] w-full'>
      <h1 className='text-white font-bold text-4xl max-w-[350px] text-center'>Our blessed clients said this about us</h1>
      <div className='flex space-x-8 max-sm:flex-col max-sm:space-y-10 w-full'>
        {testimonials.map((testimonial,index) => (
          <div key={index} className='space-y-6'>
            <div className='bg-white h-[232px] rounded-2xl flex flex-col justify-center items-center p-5 max-sm:px-10 max-sm:w-[310px] max-sm:py-5 max-sm:h-fit'>
              <h1 className='font-semibold text-[var(--p)] text-center'>{testimonial.userTitle}</h1>
              <p className='text-center'>{testimonial.userdesc}</p>
            </div>
            <div className='flex justify-center items-center space-x-4'>
              <img src={testimonial.userimg} alt="Image" className='w-[50px]' />
              <div>
                <h1 className='font-semibold text-white'>{testimonial.username}</h1>
                <p className='!text-white'>{testimonial.userrole}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Testimonial