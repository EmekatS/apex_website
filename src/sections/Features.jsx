import React from 'react'
import { features } from '../constants'
import FearureCards from '../components/FearureCards'

const Features = () => {
  return (
    <>
    <section className='h-[400px] flex flex-col justify-center items-center space-y-12 max-sm:h-full pt-20'>
        <h1 className='text-2xl font-bold max-sm:text-center'>Features for a better experience</h1>
        <div className='flex max-sm:flex-col'>
            {features.map((feature, index) => (
                <FearureCards key={index} featureName={feature.title} featureDesc={feature.para} featureColor={feature.color} />
            ))}
        </div>
    </section>
    </>
  )
}

export default Features