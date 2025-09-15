import ClientsSliderComponent from '@/app/components/home/ClientsSliderComponent'
import CompanyAdvandages from '@/app/components/home/CompanyAdvandages'
import CompanyInfoComponent from '@/app/components/home/CompanyInfoComponent'
import HomeComponent from '@/app/components/home/HomeComponent'
import ServiceComponent from '@/app/components/home/ServiceComponent'
import React from 'react'

const HomePage = () => {
  return (
    <div className='overflow-x-hidden'>
      <HomeComponent />

      <ClientsSliderComponent />

      <CompanyInfoComponent />

      <ServiceComponent />

      <CompanyAdvandages />
    </div>
  )
}

export default HomePage