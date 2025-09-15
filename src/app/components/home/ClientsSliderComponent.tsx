'use client'
import React from 'react'
import { motion } from 'motion/react'
import Image from 'next/image'

const ClientsSliderComponent = () => {
    const logoes = [
        '/images/partners/cocacola.png',
        '/images/partners/heineken.png',
        '/images/partners/whitecottage.webp',
    ];
    // const duplicatedImages = [...logoes, ...logoes, ...logoes];
    return (
        <div className='relative w-full overflow-hidden'>
            <div className='w-full bg-white pt-10'>
                <h2 className='w-full text-center tracking-wide uppercase font-monserret text-[var(--font-color)] text-lg'>
                    Trusted By
                </h2>

                <motion.div
                    className='flex justify-center space-x-[100px]'
                    initial={{
                        y: 200,
                        opacity: 0
                    }}
                    whileInView={{
                        y: 0,
                        opacity: 1
                    }}
                >
                    {logoes.map((l, i) => (
                        <Image
                            className='w-[250px] ml-[20px] text-center shrink-0 grayscale-100 hover:grayscale-0 transition-all'
                            src={l}
                            alt='l'
                            key={i}
                            width={500}
                            height={500}
                        />
                    ))}
                </motion.div>
            </div>

            {/* <motion.div 
                style={{ width: `${duplicatedImages.length * 120}px` }}
                animate={{
                x: ["0%", "-33.33%"],
                // x: '-33.3%'
                }}
                transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear",
                }}
                className='relative w-full opacity-80 flex items-center justify-start h-[150px] overflow-x-hidden'
            >
                {duplicatedImages.map((l, i) => (
                    <Image
                        className='w-[100px] ml-[20px] text-center shrink-0 grayscale-100'
                        src={l}
                        alt='l'
                        key={i}
                        width={252}
                        height={252}
                    />
                ))}
            </motion.div>
            <div className='absolute w-[50px] h-full shadow-[15px_0px_30px_0px_rgba(255,255,255,1)] bg-[rgba(255,255,255,0.8)] top-0 left-0' />
            <div className='absolute w-[50px] h-full shadow-[-15px_0px_30px_0px_rgba(255,255,255,1)] bg-[rgba(255,255,255,0.8)] top-0 right-0' /> */}
        </div>
    )
}

export default ClientsSliderComponent