'use client'
import React from 'react'
import { motion } from "motion/react"

const HomeComponent = () => {
  return (
    <div className='relative w-full h-[100vh] flex justify-center'>
        <div className='w-full max-w-[80rem] h-full grid grid-cols-2'>
            <div className='flex justify-center items-center'>
                <div className='space-y-5 px-5'>
                    <h1 className='text-[4rem] leading-[4.5rem] text-[#3c3c3c] font-monserret font-bold tracking-wide'>
                        InnoScript
                    </h1>
                    <h2 className='text-[var(--color-primary)]  text-[2.5rem] leading-[3rem] font-monserret font-bold tracking-wide'>
                        Digital Transformation Service & Software House
                    </h2>
                    <p className='text-[var(--font-color)] font-sm font-monserret'>
                        InnoScript Myanmar is a forward-thinking IT company dedicated to delivering innovative digital solutions that empower businesses across Myanmar and beyond.
                    </p>

                    <button className='px-5 py-3 bg-[var(--color-primary-dark)] tracking-wide text-white rounded-[10px] shadow-sm'>
                        Get Started
                    </button>
                </div>
            </div>

            <div className='relative flex justify-center items-center'>
                <motion.div
                    className='absolute top-[150px] bg-[var(--color-primary)] right-20 w-[50px] h-[50px] rounded-full'
                    animate={{
                        scale: [1, 1.3, 1],
                    }}
                    transition={{ repeat: Infinity, duration: 2 }}
                />
                <motion.div
                    className='absolute bottom-[130px] bg-[var(--color-primary)] left-10 w-[50px] h-[50px]'
                    animate={{
                        rotate: [0, -360],
                        borderRadius: [0, '50%', 0]
                    }}
                    transition={{ repeat: Infinity, duration: 2 }}
                />
                <motion.img
                    animate={{
                        rotate: [0, 360]
                    }}
                    transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
                    className=' w-[380px]'
                    src={'/images/bg.webp'}
                    width={500}
                    height={500}
                    alt='illu'
                />
            </div>
        </div>
    </div>
  )
}

export default HomeComponent