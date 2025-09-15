import Image from 'next/image'
import React from 'react'
import { BiChevronRight } from 'react-icons/bi'

const teams = [
    {
        id: 1,
        name: 'Aung Htet Paing',
        position: 'CEO & Founder',
        description: [
            'Aung Htet Paing is a passionate technology entrepreneur and the founder of InnoScript Myanmar, a growing IT company focused on delivering innovative software solutions and digital transformation services. With a strong belief in the power of technology to improve lives and businesses, he established InnoScript to empower local and international clients through smart, scalable, and efficient IT solutions.',
            "With a background in software engineering and years of experience in the tech industry, Aung Htet Paing leads a dynamic team of developers and creatives dedicated to excellence. His vision combines modern digital trends with the unique needs of Myanmar's evolving tech landscape. He is committed to nurturing local talent, promoting innovation, and contributing to the growth of Myanmar’s digital economy."
        ],
        skills: [
            'Leadership',
            'Strategy',
            'Business Development'
        ],
        projects: [
            'Kubota POS System',
            'Kilo Taxi Platform',
            'AYASOMPO Insurance App'
        ],
        image: '/images/teams/aunghtetpaing.webp'
    },
    {
        id: 2,
        name: 'Aung Htet Paing',
        position: 'CEO & Founder',
        description: [
            'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam et autem excepturi asperiores ipsam. Beatae sed aspernatur deserunt recusandae, tempore eos dignissimos cum dolore saepe autem delectus. Omnis, adipisci delectus?',
            'Beatae sed aspernatur deserunt recusandae, tempore eos dignissimos cum dolore saepe autem delectus. Omnis, adipisci delectus?',
            'Quisquam et autem excepturi asperiores ipsam. Beatae sed aspernatur deserunt recusandae, tempore eos dignissimos cum dolore saepe autem delectus. Omnis, adipisci delectus?'
        ],
        skills: [
            'Leadership',
            'Strategy',
            'Business Development'
        ],
        projects: [
            'Kubota POS System',
            'Kilo Taxi Platform',
            'AYASOMPO Insurance App'
        ],
        image: '/images/teams/aunghtetpaing.webp'
    },
    {
        id: 3,
        name: 'Aung Htet Paing',
        position: 'CEO & Founder',
        description: [
            'Aung Htet Paing is a passionate technology entrepreneur and the founder of InnoScript Myanmar, a growing IT company focused on delivering innovative software solutions and digital transformation services. With a strong belief in the power of technology to improve lives and businesses, he established InnoScript to empower local and international clients through smart, scalable, and efficient IT solutions.',
        ],
        skills: [
            'Leadership',
            'Business Development',
        ],
        projects: [
            'Kubota POS System',
            'Kilo Taxi Platform',
            'AYASOMPO Insurance App'
        ],
        image: '/images/teams/aunghtetpaing.webp'
    },
]

const TeamMemberComponent = () => {
    return (
        <div className='w-full flex justify-center bg-white'>
            <div className='w-full max-w-[80rem] py-15'>
                <h1 className='text-[24px] uppercase font-monserret text-[var(--font-color)] text-center'>
                    Our Team Members
                </h1>
                <div className='grid grid-cols-3 gap-10 mt-10'>
                    {
                        teams.map((t) => (
                            <div 
                                className='relative shadow-sm hover:shadow-xl transition-all rounded-[20px] bg-[var(--background)] w-full max-w-[400px] h-[500px] py-5 px-5'
                                key={t.id}
                            >
                                <div
                                    className='flex space-x-3'
                                >
                                    <Image
                                        className='w-[100px] h-[100px] rounded-full'
                                        src={t.image}
                                        width={800}
                                        height={800}
                                        alt={t.name}
                                    />
                                    <div className='space-y-1'>
                                        <p className='font-monserret text-xl text-[var(--font-color)] font-semibold'>
                                            {t.name}
                                        </p>
                                        <p className='text-sm font-monserret text-[var(--color-primary)]'>
                                            {t.position}
                                        </p>
                                        <div className='flex flex-wrap'>
                                            {
                                                t.skills.map((s,i) => (
                                                    <span 
                                                        className='text-xs rounded-md text-white mr-2 mb-2 py-1 px-2 bg-[var(--color-primary)]' 
                                                        key={i}
                                                    >
                                                        {s}
                                                    </span>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </div> 
                                <div className='h-[310px] w-full py-2 line-clamp-[14] overflow-hidden'>
                                    {
                                        t.description.map((d,i) => (
                                            <p className='text-sm py-2 font-monserret text-[var(--font-color)] tracking-wide' key={i}>
                                                {d}
                                            </p>
                                        ))
                                    }
                                </div>
                                <div className='absolute bottom-0 translate-x-[-50%] left-[50%] flex justify-center items-center'>
                                    <a className='w-full py-3 text-sm flex items-center text-[var(--color-primary)] max-w-[100px] cursor-pointer underline font-monserret '>
                                        <span>
                                            View More
                                        </span>
                                        <BiChevronRight />
                                    </a>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default TeamMemberComponent