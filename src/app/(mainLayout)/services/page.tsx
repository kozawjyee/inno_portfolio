import Image from 'next/image'
import React from 'react'
import { PiSealCheckBold } from 'react-icons/pi'

const services = [
    {
        id: 1,
        image: '/images/software_development.jpg',
        title: 'Software Development',
        description: 'Tailored software solutions designed to meet your specific business requirements and challenges.',
        features: [
          'Enterprise Software Solutions',
          'Business Process Automation',
          'Legacy System Modernization',
          'API Development & Integration',
          'Microservices Architecture',
          'Cloud-Native Applications'
        ],
        technologies: [
          'Java',
          'Python',
          'C#',
          '.NET',
          'Node.js',
          'PHP'
        ]
    },
    {
        id: 2,
        image: '/images/mobile_app.jpg',
        title: 'Mobile App Development',
        description: 'Native and cross-platform mobile applications for iOS and Android platforms.',
        features: [
          'Native iOS & Android Apps',
          'Cross-Platform Development',
          'Progressive Web Apps (PWA)',
          'Mobile UI/UX Design',
          'App Store Optimization',
          'Mobile App Maintenance'
        ],
        technologies: [
          'React Native',
          'Flutter',
          'Swift',
          'Kotlin',
          'Xamarin',
        ]
    },
    {
        id: 3,
        image: '/images/desktop_app.jpg',
        title: 'Desktop App Development',
        description: 'Cross-platform desktop applications for Windows, Linux, and macOS operating systems.',
        features: [
          'Windows Desktop Applications',
          'Linux Applications',
          'macOS Applications',
          'Cross-Platform Solutions',
          'Desktop UI/UX Design',
          'Application Deployment'
        ],
        technologies: [
          'Electron',
          'Qt',
          'WPF',
          'JavaFX',
          'Python tkinter',
        ]
    },
    {
        id: 4,
        image: '/images/web_app.jpg',
        title: 'Web Application Development',
        description: 'Modern, responsive web applications and websites built with cutting-edge technologies.',
        features: [
          'Responsive Web Design',
          'Single Page Applications (SPA)',
          'E-commerce Platforms',
          'Content Management Systems',
          'Web App Optimization',
          'Progressive Web Apps'
        ],
        technologies: [
          'React.js',
          'Vue.js',
          'Angular',
          'Laravel',
          'Django',
          'Express.js'
        ]
    },
    {
        id: 5,
        image: '/images/payment_gateway.jpg',
        title: 'Payment Gateway Integration',
        description: 'Secure payment processing solutions for seamless online transactions.',
        features: [
          'Multiple Payment Methods',
          'Secure Transaction Processing',
          'Fraud Detection Systems',
          'Payment Analytics',
          'Mobile Payment Integration',
          'Cryptocurrency Support'
        ],
        technologies: [
          'Stripe',
          'PayPal',
          'Square',
          'Razorpay',
          'Braintree',
        ]
    },
    {
        id: 6,
        image: '/images/database_solution.jpg',
        title: 'Database Solutions',
        description: 'Comprehensive database design, development, and management services',
        features: [
          'Database Design & Architecture',
          'Data Migration Services',
          'Database Performance Optimization',
          'Backup & Recovery Solutions',
          'Data Analytics & Reporting',
          'Cloud Database Management'
        ],
        technologies: [
          'MySQL',
          'PostgreSQL',
          'MongoDB',
          'Redis',
          'Firebase',
        ]
    },
];


const process = [
  {
    id: 1,
    no: '01',
    title: 'Discovery & Planning',
    description: 'Understanding your requirements, goals, and defining project scope'
  },
  {
    id: 2,
    no: '02',
    title: 'Design & Architecture',
    description: 'Creating detailed designs, wireframes, and technical architecture'
  },
  {
    id: 3,
    no: '03',
    title: 'Development & Testing',
    description: 'Agile development with continuous testing and quality assurance'
  },
  {
    id: 4,
    no: '04',
    title: 'Deployment & Support',
    description: 'Seamless deployment and ongoing maintenance support'
  },
]

const ServicePage = () => {
  return (
    <div className='w-full h-full'>
      <div 
        style={{
          backgroundImage: 'url(/images/service_bg.jpg)'
        }}
        className='w-full h-screen bg-no-repeat bg-center bg-cover'
      >
        <div className=' w-full flex justify-center '>
          <div className='relative flex justify-center w-full max-w-[80rem]'>
            <div className='mt-[120px] pb-10 rounded-[20px] space-y-5 px-10 bg-[rgba(0,0,0,0.3)] w-full max-w-[700px]'>
              <h1 className='text-center pt-10 text-[45px] font-bold font-monserret text-[#FFF]'>
                Our Services
              </h1>
              <p className='text-center text-[18px] font-monserret text-[#FFF]'>
                Comprehensive digital transformation services delivered by our talented young team across Southeast Asia
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='w-full flex justify-center'>
        <div className='w-full max-w-[80rem]'>
          <div className='py-15'>
            <div className='flex flex-col items-center'>
              <h1 className='text-[24px] uppercase font-monserret text-[var(--font-color)] text-center'>
                What We Offer
              </h1>
              <p className='font-monserret text-[var(--font-color)] max-w-[600px] text-center'>
                From custom software development to mobile apps and payment integration, we provide end-to-end solutions for your digital transformation needs
              </p>
            </div>

            <div className='space-y-20 mt-10'>
              {
                services.map((s, i) => (
                  <div
                    style={{
                      
                    }}
                    className='w-full gap-10 grid grid-cols-2 p-5 bg-white rounded-[30px] shadow-md'
                    key={s.id}
                  >
                    <Image
                      className='w-full max-w-[400px] self-center justify-self-center'
                      src={s.image}
                      width={2000}
                      height={2000}
                      alt={s.title}
                      style={{
                        order: i % 2 === 0 ? 1 : 2
                      }}
                    />
                    <div
                      className='px-3 py-2 space-y-3'
                      style={{
                        order: i % 2 === 0 ? 2 : 1
                      }}
                    >
                      <h2 className='font-monserret text-lg font-semibold'>
                        {s.title}
                      </h2>
                      <p className='text-sm font-monserret text-[var(--font-color)]'>
                        {s.description}
                      </p>
                      <p className='font-monserret text-[var(--color-primary)]'>
                        Key Features:
                      </p>
                      <ul className='space-y-3'>
                          {
                            s.features.map((f,i) => (
                              <li 
                                className='text-sm font-monserret text-[var(--font-color)] flex items-center space-x-3'
                                key={i}
                              >
                                <PiSealCheckBold fontSize={"18px"} color='var(--color-primary)' />
                                <span>{f}</span>
                              </li>
                            ))
                          }
                      </ul>

                      <p className='font-monserret text-[var(--color-primary)]'>
                        Technologies:
                      </p>
                      <div className='flex flex-wrap'>
                        {
                          s.technologies.map((t,i) => (
                            <span 
                                className='text-xs rounded-md text-white mr-2 mb-2 py-1 px-2 bg-[var(--color-primary)]' 
                                key={i}
                            >
                                {t}
                            </span>
                          ))
                        }
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </div>

      <div className='w-full flex justify-center bg-white'>
        <div className='w-full max-w-[80rem]'>
            <div className='py-15 flex flex-col items-center'>
              <div className='flex flex-col items-center'>
                <h1 className='text-[24px] uppercase font-monserret text-[var(--font-color)] text-center'>
                  Our Development Process
                </h1>
                <p className='font-monserret text-[var(--font-color)] max-w-[600px] text-center'>
                  We follow a proven methodology to ensure successful project delivery
                </p>
              </div>

              <div className='relative w-full h-[300px]'>
                <div 
                  className='absolute top-[50%] translate-y-[-50%] w-[calc(100%-(100%*1/5))] left-[50%] translate-x-[-50%] h-[3px] bg-[var(--color-primary)]'
                >
                </div>
                <div className='absolute top-0 left-0 w-full h-full grid grid-cols-4'>
                  {
                    process.map((p) => (
                      <div
                        style={{
                          justifySelf: 'center'
                        }}
                        className='relative self-center'
                        key={p.id}
                      >
                        <div className='w-[75px] tracking-wide font-monserret text-lg font-semibold h-[75px] bg-[var(--color-primary)] rounded-full flex justify-center items-center text-white'>
                          {p.no}
                        </div>
                        <p className='absolute top-[-45px] left-[-75px] w-[250px] text-center text-lg font-monserret font-semibold'>
                          {p.title}
                        </p>
                        <p className='absolute top-[85px] left-[-75px] text-[var(--font-color)] w-[250px] text-center text-sm font-monserret'>
                          {p.description}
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
  )
}

export default ServicePage