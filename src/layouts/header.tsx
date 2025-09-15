import NavMenu from '@/app/components/NavMenu'
import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
    <div className='fixed z-90 flex justify-center backdrop-blur-sm top-0 left-0 w-[100vw] h-[60px]'>
      <div className='w-full max-w-[80rem] h-full grid grid-cols-2'>
        <div className='self-center px-10'>
          <Image
            className='w-[50px]'
            src={'/images/logo.png'}
            alt='logo'
            width={456}
            height={456}
          />
        </div>
        <div className='self-center justify-self-end text-[var(--font-color)]'>
          <NavMenu />
        </div>
      </div>
    </div>
  )
}

export default Header