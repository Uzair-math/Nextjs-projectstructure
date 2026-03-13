import React from 'react'
import Container from './Container'
import Link from 'next/link'
import style from '../styles/header.module.css'

export default function Header() {
  return (
    <header className={`py-3 px-1 shadow`}>
      <div className='container'>
        <div className="flex justify-between items-center"> 
                <div className='flex items-center'>
                  Logo
                </div>
                <div className='border p-2 w-25 ' >
                    <input 
                    type="text"
                    placeholder='Search for products...'
                    
                    />
                </div>
                <NavBar />
        </div>
      </div>
    </header>
  )
}


const NavBar = () =>{
    return(
        <nav className='flex items-center gap-5'>
            <ul className={`flex items-center gap-3 font-semibold m-0  ${style.removeunderline}`} >
                <li>
                    <Link href="#">Home</Link>
                </li>
                <li>
                    <Link href="#">About</Link>
                </li>
                <li>
                    <Link href="#">Portfolio</Link>
                </li>
                <li>
                    <Link href="#">Contact</Link>
                </li>
            </ul>
         
        </nav>
    )
}