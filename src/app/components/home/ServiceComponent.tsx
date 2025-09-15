'use client'
import React from 'react'
import { BiChevronRight } from 'react-icons/bi'
import HoverImageComponent from '../shared/HoverImageComponent'
import { motion } from 'motion/react'

const services = [
    {
        id: 1,
        image: '/images/software_development.jpg',
        title: 'Software Development',
        description: 'Tailored software solutions designed to meet your specific business requirements and challenges.'
    },
    {
        id: 2,
        image: '/images/mobile_app.jpg',
        title: 'Native Mobile App Development',
        description: 'Native and cross-platform mobile applications for iOS and Android platforms.'
    },
    {
        id: 3,
        image: '/images/desktop_app.jpg',
        title: 'Desktop App Development',
        description: 'Cross-platform desktop applications for Windows, Linux, and macOS operating systems.'
    },
    {
        id: 4,
        image: '/images/web_app.jpg',
        title: 'Web App Development',
        description: 'Modern, responsive web applications and websites built with cutting-edge technologies.'
    },
    {
        id: 5,
        image: '/images/payment_gateway.jpg',
        title: 'Payment Gateway Integration',
        description: 'Secure payment processing solutions for seamless online transactions.'
    },
    {
        id: 6,
        image: '/images/database_solution.jpg',
        title: 'Database Solutions',
        description: 'Comprehensive database design, development, and management services'
    },
]

const ServiceComponent = () => {
  return (
    <div className='w-full flex justify-center bg-white py-10 overflow-hidden'>
        <div className='w-full max-w-[80rem]'>
            <div className='grid grid-cols-2'>
                <div className=''>
                    <h1 className='font-monserret py-2 text-[24px] text-[var(--color-primary)] font-semibold tracking-wide'>
                        What we offer?
                    </h1>
                    <p className='font-monserret text-sm text-[var(--font-color)] tracking-wide'>
                        From custom software development to mobile apps and payment integration, we provide end-to-end solutions for your digital transformation needs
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
                    Our Services
            </h1>

            <div className='mt-10 grid grid-cols-3 gap-x-5 gap-y-10'>
                {
                    services.map((s) => (
                        <motion.div 
                        initial={{
                                y: 200,
                                opacity: 0
                            }}
                            whileInView={{
                                y: 0,
                                opacity: 1
                            }}
                            className='self-center justify-self-center'
                            key={s.id}
                        >
                            <HoverImageComponent
                                description={s.description}
                                title={s.title}
                                image={s.image}
                            />
                        </motion.div>
                    ))
                }   
            </div>            
        </div>
    </div>
  )
}

export default ServiceComponent