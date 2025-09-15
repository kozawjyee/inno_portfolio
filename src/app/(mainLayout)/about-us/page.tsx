import TeamMemberComponent from '@/app/components/about/TeamMemberComponent'
import Image from 'next/image'
import React from 'react'
import { GrAchievement } from 'react-icons/gr'
import { MdOutlineCalendarToday, MdOutlineLocationOn } from 'react-icons/md'
import { RiTeamLine } from 'react-icons/ri'

const cardData = [
  {
    id: 1,
    title: 'Based in Myanmar, Thailand, Vietnam',
    icon: <MdOutlineLocationOn className='shrink-0' fontSize={"30px"} />
  },
  {
    id: 2,
    title: '25+ Team Members',
    icon: <RiTeamLine className='shrink-0' fontSize={"30px"} />
  },
  {
    id: 3,
    title: 'Established 2023',
    icon: <MdOutlineCalendarToday className='shrink-0' fontSize={"30px"} />
  },
  {
    id: 4,
    title: '20+ Projects ',
    icon: <GrAchievement className='shrink-0' fontSize={"30px"} />
  },
]

const AboutUs = () => {
  return (
    <div className='w-full h-full'>
      <div 
        style={{
          backgroundImage: 'url(/images/cooperate_bg.jpg)'
        }}
        className='w-full h-screen bg-no-repeat bg-center bg-cover'
      >
        <div className=' w-full flex justify-center '>
          <div className='relative flex justify-center w-full max-w-[80rem]'>
            <div className='mt-[120px] pb-10 rounded-[20px] space-y-5 px-5 bg-[rgba(0,0,0,0.2)] w-full max-w-[700px]'>
              <h1 className='text-center pt-10 text-[45px] font-bold font-monserret text-[#FFF]'>
                About InnoScript
              </h1>
              <p className='text-center text-[18px] font-monserret text-[#FFF]'>
                Founded in Myanmar, InnoScript has emerged as a leading digital transformation company, providing innovative software solutions to businesses across Southeast Asia and beyond.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='w-full flex justify-center'>
        <div className='w-full max-w-[80rem]'>
          <div className='py-20'>
            <div className='grid grid-cols-2 gap-10'>
              <Image
                className='rounded-[30px] border-2 shadow-md border-[#d6d6d6]'
                src={'/images/team_photo.webp'}
                width={2400}
                height={1600}
                alt='team_photo'
                />
                <div className='px-5'>
                  <h1 className='font-monserret tracking-wide text-[30px] font-semibold mb-5'>
                    About Us
                  </h1>
                  <h2 className='font-monserret text-[var(--font-color)]'>
                    With our talented young team of developers, designers, and project managers, we specialize in creating custom software solutions that drive business growth and operational efficiency.
                  </h2>
                  <div className='grid grid-cols-2 mt-10 gap-10'>
                    {
                      cardData.map((c) => (
                        <div 
                          className='max-w-[250px] font-monserret text-[var(--color-primary)] h-[90px] flex justify-center items-center space-x-3 py-3 px-5 bg-white shadow-md rounded-[15px]'
                          key={c.id}
                        >
                          {c.icon}
                          <p className=''>
                            {c.title}
                          </p>
                        </div>
                      ))
                    }
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      <TeamMemberComponent />
    </div>
  )
}

export default AboutUs