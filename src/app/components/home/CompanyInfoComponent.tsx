'use client'
import React from 'react'
import { BiChevronRight } from 'react-icons/bi'
import { FiTarget } from 'react-icons/fi'
import { GiAchievement } from 'react-icons/gi'
import { MdOutlinePeopleAlt } from 'react-icons/md'
import { motion } from 'motion/react'

const values = [
    {
        id: 1,
        icon: <MdOutlinePeopleAlt fontSize={"50px"} color='var(--color-primary)' />,
        title: 'Innovation',
        descirption: 'We embrace cutting-edge technologies and creative solutions to solve complex challenges.'
    },
    {
        id: 2,
        icon: <GiAchievement fontSize={"50px"} color='var(--color-primary)' />,
        title: 'Quality',
        descirption: 'We maintain the highest standards in every project, ensuring robust and reliable solutions.'
    },
    {
        id: 3,
        icon: <FiTarget fontSize={"50px"} color='var(--color-primary)' />,
        title: 'Collaboration',
        descirption: 'We work closely with our clients as partners, ensuring transparent communication and shared success.'
    },
]

const CompanyInfoComponent = () => {
  return (
    <div className='w-full flex justify-center py-10 px-10 overflow-hidden'>
        <div className='w-full max-w-[80rem]'>
            <div className='grid grid-cols-2'>
                <div className=''>
                    <h1 className='font-monserret py-2 text-[24px] text-[var(--color-primary)] font-semibold tracking-wide'>
                        What we focus?
                    </h1>
                    <p className='font-monserret text-sm text-[var(--font-color)] tracking-wide'>
                        We focus on quality, efficiency, and creativity, we specialize in software development, web and mobile applications, IT consulting, and digital transformation services.
                    </p>
                </div>
                <div className='justify-self-end self-center'>
                    <button className='flex items-center py-3 px-10 border rounded-md border-[var(--color-primary)] text-[var(--color-primary)]'>
                        <span>
                            Learn More
                        </span>
                        <BiChevronRight fontSize={"24px"} />
                    </button>
                </div>
            </div>

            <h1 className='mt-20 w-full text-center tracking-wide uppercase font-monserret text-[var(--font-color)] text-lg'>
                    Our Core Values
            </h1>

            <motion.div 
                className='mt-10'
                    initial={{
                        y: 200,
                        opacity: 0
                    }}
                    whileInView={{
                        y: 0,
                        opacity: 1
                    }}
            >
                <div className='mt-10 flex justify-around'>
                    {
                        values.map((v) => (
                            <div key={v.id} className='flex flex-col items-center w-full space-y-3 max-w-[300px] bg-white py-8 px-3 shadow rounded-[20px]'>
                                {v.icon}
                                <h3 className='text-center font-monserret text-[24px] text-[var(--font-color)]'>
                                    {v.title}
                                </h3>
                                <p className='text-center text-[16px] font-monserret text-sm text-[var(--font-color)]'>
                                    {v.descirption}
                                </p>
                            </div>
                        ))
                    }
                </div>
            </motion.div>
        </div>
    </div>
  )
}

export default CompanyInfoComponent