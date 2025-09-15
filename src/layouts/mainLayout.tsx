import React, { ReactNode } from 'react'
import Header from './header'
import Footer from './footer'

const MainLayout = ({children}: {children: ReactNode}) => {
  return (
    <div>
        <Header />
        <div className='relative'>
          {children}
        </div>
        <Footer />
    </div>
  )
}

export default MainLayout