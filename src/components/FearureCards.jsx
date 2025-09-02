import React from 'react'

const FearureCards = props => {
  return (
    <>
    <div className='flex space-x-3 p-3'>
        <div>
            <div className={`size-[50px] rounded-full ${props.featureColor}`}></div>
        </div>
        <div className='space-y-2.5'>
            <h1 className='font-semibold'>{props.featureName}</h1>
            <p>{props.featureDesc}</p>
        </div>
    </div>
    </>
  )
}

export default FearureCards