import React from 'react'

const Button = props => {
  return (
    <button className='bg-[var(--p)] text-white font-bold px-6 py-3 rounded-md hover:bg-[var(--p-dark)] transition-all duration-300 w-fit cursor-pointer'>{props.btnContext}</button>
  )
}

export default Button