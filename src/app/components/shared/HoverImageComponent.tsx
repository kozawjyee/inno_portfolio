'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from 'motion/react'

const HoverImageComponent = ({title, description, image}: {title: string, description: string, image: string}) => {
    const [isHover, setIsHover] = useState<boolean>(false);
    return (
        <motion.div 
            className='relative w-full max-w-[350px] h-[400px] overflow-hidden rounded-[20px]'
            animate={{
                boxShadow: isHover ? '0px 2px 5px 0px rgba(0,0,0,0.3)': 0
            }}    
        >
            <div 
                className='w-full h-full absolute z-10'
                onMouseEnter={() => setIsHover(true)}
                onMouseLeave={() => setIsHover(false)}
            >

            </div>
            <Image
                className='w-[350px] h-[350px]'
                src={image}
                alt={title}
                width={2000}
                height={2000}
            />
            <motion.div
                className='space-y-5 p-5 bg-[rgba(255,255,255,1)] h-full'
                animate={{
                    y: isHover ? -150 : 0,
                }}
            >
                <h2 className='text-center text-[20px] font-semibold text-[var(--font-color)] tracking-wider font-monserret'>
                    {title}
                </h2>
                <p className='text-center font-monserret text-[var(--font-color)]'>
                    {description}
                </p>
            </motion.div>
        </motion.div>
    )
}

export default HoverImageComponent