import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { FaLine, FaTelegram, FaViber, FaWhatsapp } from 'react-icons/fa';
import { IoLogoWechat } from 'react-icons/io5';
import { MdOutlineLocationOn, MdOutlineMail, MdOutlinePhone } from 'react-icons/md';

const Footer = () => {
  const regions = ['myanmar', 'thailand', 'vietnam', 'laos', 'philippines'];
  return (
    <div className='w-full flex justify-center bg-[#1C1D21] py-20'>
      <div className='w-full max-w-[80rem]'>
        <div className='grid grid-cols-4'>
          <div className='space-y-3 justify-self-center'>
            <div className='flex items-center space-x-5'>
              <div className='bg-white w-[50px] h-[50px] rounded-full'>
                <Image
                  className='w-[50px]'
                  src={'/images/logo.png'}
                  alt='logo'
                  width={456}
                  height={456}
                />
              </div>
              <h2 className='text-[var(--font-light)] text-[30px] font-monserret'>
                InnoScript
              </h2>
            </div>
            <p className='text-[var(--font-light-thin)] text-sm'>
              Copyright © 2025 InnoScript Co.,Ltd. All rights reserved.
            </p>
          </div>

          <div className='justify-self-center'>
            <div>
              <h3 className='text-[var(--font-light)] font-semibold tracking-wide'>
                Links
              </h3>

              <div className='flex flex-col space-y-5 mt-5'>
                <Link className='text-[var(--font-light-thin)]' href={"#"}> About Us </Link>
                <Link className='text-[var(--font-light-thin)]' href={"#"}> Services </Link>
                <Link className='text-[var(--font-light-thin)]' href={"#"}> Portfolio </Link>
                <Link className='text-[var(--font-light-thin)]' href={"#"}> Contact Us </Link>
              </div>
            </div>
          </div>


          <div className='justify-self-center'>
            <div>
              <h3 className='text-[var(--font-light)] font-semibold tracking-wide'>
                Our Service Regions
              </h3>

              <div className='flex flex-col space-y-5 mt-5'>
                {
                  regions.map((r, i) => (
                    <div key={i} className='flex items-center space-x-2'>
                      <Image
                        className='w-[35px]'
                        src={`/images/flags/${r}.png`}
                        alt='mmFlag'
                        width={1024}
                        height={1024}
                      />
                      <p className='text-[var(--font-light-thin)] capitalize'>
                        {r}
                      </p>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>


          <div className='justify-self-center'>
            <div>
              <h3 className='text-[var(--font-light)] font-semibold tracking-wide'>
                Contact Address
              </h3>

              <div className='flex flex-col space-y-5 mt-5'>
                <div className='text-[var(--font-light-thin)] flex space-x-3'>
                  <MdOutlineLocationOn color='var(--font-light)' className='shrink-0' fontSize={"25px"} />
                  <p>
                    Building A8, Room 702, Shwegabar Housing, Mindhana Road, Mayangone, Yangon
                  </p>
                </div>

                <div className='text-[var(--font-light-thin)] flex space-x-3'>
                  <MdOutlinePhone color='var(--font-light)' className='shrink-0' fontSize={"25px"} />
                  <p>
                    +959 - 421038123, +959 - 447449563, +66 619627690
                  </p>
                </div>

                <div className='text-[var(--font-light-thin)] flex space-x-3'>
                  <MdOutlineMail color='var(--font-light)' className='shrink-0' fontSize={"25px"} />
                  <p>
                    info@innoscript.co
                  </p>
                </div>

                <div className='text-[var(--font-light)] flex space-x-5 items-center'>
                  <a href='#'>
                    <FaViber color='var(--font-light)' fontSize={"35px"} />
                  </a>
                  
                  <a href='#'>
                    <FaTelegram color='var(--font-light)' fontSize={"35px"} />
                  </a>

                  <a href='#'>
                    <FaLine color='var(--font-light)' fontSize={"35px"} />
                  </a>

                  <a href='#'>
                    <FaWhatsapp color='var(--font-light)' fontSize={"35px"} />
                  </a>

                  <a href='#'>
                    <IoLogoWechat color='var(--font-light)' fontSize={"35px"} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer