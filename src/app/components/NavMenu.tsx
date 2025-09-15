import Link from 'next/link'
import React from 'react'

const Navs = [
    {
        id: 1,
        name: 'Home',
        href: '/'
    },
    {
        id: 2,
        name: 'Services',
        href: '/services'
    },
    {
        id: 3,
        name: 'About Us',
        href: '/about-us'
    },
    // {
    //     id: 4,
    //     name: 'News And Events',
    //     href: '/contact-us'
    // },
    {
        id: 5,
        name: 'Contact Us',
        href: '/contact-us'
    },
]

const NavMenu = () => {
  return (
    <div className='space-x-7'>
        {
            Navs.map((nav) => (
                <Link key={nav.id} href={nav.href}>{nav.name}</Link>
            ))
        }
    </div>
  )
}

export default NavMenu