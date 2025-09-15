import React from 'react'
import { BiChevronRight } from 'react-icons/bi'
import { FiZap } from 'react-icons/fi'
import { GoDatabase } from 'react-icons/go'
import { MdOutlineShield } from 'react-icons/md'
import AdvandatagesComponent from '../shared/AdvandatagesComponent'

const advantages = [
    {
        id: 1,
        title: 'Fast Delivery',
        icon: <FiZap fontSize={"35px"} color='#FFFFFF'/>,
        description: 'Our agile development approach ensures quick turnaround times without compromising quality.'
    },
    {
        id: 2,
        title: 'Secure Solutions',
        icon: <MdOutlineShield fontSize={"35px"} color='#FFFFFF'/>,
        description: 'We implement industry-standard security practices to protect your data and applications.'
    },
    {
        id: 3,
        title: 'Scalable Architecture',
        icon: <GoDatabase fontSize={"35px"} color='#FFFFFF'/>,
        description: 'Our solutions are built to grow with your business, ensuring long-term value and flexibility.'
    },
]

const CompanyAdvandages = () => {
  return (
<div className='w-full flex justify-center py-10 overflow-hidden'>
        <div className='w-full max-w-[80rem]'>
            <div className='w-full'>
                <h1 className='font-monserret py-2 text-[24px] text-[var(--font-color)] text-center font-semibold tracking-wide'>
                    Why Choose InnoScript?
                </h1>
            </div>

            <div className='grid grid-cols-1'>
                {
                    advantages.map((a) => (
                        <div className='justify-self-center w-full' key={a.id}>
                            <AdvandatagesComponent
                                description={a.description}
                                title={a.title}
                                icon={a.icon}
                            />
                        </div>
                    ))
                }    
            </div>    
        </div>
    </div>
  )
}

export default CompanyAdvandages