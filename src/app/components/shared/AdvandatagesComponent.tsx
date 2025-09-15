'use client'
import React, { ReactNode } from 'react'
import { motion } from 'motion/react'

const AdvandatagesComponent = ({icon, title, description}: {icon: ReactNode, title: string, description: string}) => {
  return (
        <div className='mt-10 w-full flex flex-col justify-center items-center'>
            <div className='relative w-full max-w-[800px] h-[150px]'>
                <motion.div 
                    initial={{
                        y: 50,
                        opacity: 0
                    }}
                    whileInView={{
                        y: 0,
                        opacity: 1
                    }}
                    transition={{
                        duration: 0.3
                    }}
                    className='absolute bg-[var(--color-primary)] flex flex-col justify-center items-center space-y-3 w-[150px] h-[150px] p-5 rounded-full'
                >
                    {icon}
                    <h2 className='font-semibold text-center text-[#FFFFFF] font-monserret'>
                        {title}
                    </h2>
                </motion.div>
                <motion.div 
                    initial={{
                        x: -50,
                        opacity: 0
                    }}
                    whileInView={{
                        x: 0,
                        opacity: 1
                    }}
                    transition={{
                        delay: 0.5,
                        duration: 0.3
                    }}
                    className='absolute top-0 flex justify-center items-center pl-[180px] pr-[35px] left-0 w-full h-[150px] border border-[var(--border-color)] rounded-[75px]'
                >
                    <motion.p 
                        initial={{
                            opacity: 0,
                        }}
                        whileInView={{
                            opacity: 1
                        }}
                        transition={{
                            delay: 1,
                            duration: 0.3
                        }}
                        className='text-[18px] text-[var(--font-color)] font-monserret'
                    >
                        {description}
                    </motion.p>
                </motion.div>
            </div>    
        </div>
  )
}

export default AdvandatagesComponent