'use client';
import React from 'react'
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import Link from 'next/link';
 
const Header = () => {
  const pathname = usePathname();
  return (
    <header>
      <div className='main-container inner'>
       <Link href='/'>
       <img src='/logo.svg' alt='CryptoUncle logo ' width={152} height={40}></img>
       </Link>
       <nav>
        <Link href='/'    className={cn('nav-link', {
              'is-active': pathname === '/',
              'is-home': true,
            })}>Home</Link>
        <p>Search Modal</p>
        <Link 
                    href="/coins"
            className={cn('nav-link', {
              'is-active': pathname === '/coins',
            })}

        >All Coins</Link>
       </nav>
      </div>
    </header>
  )
}

export default Header