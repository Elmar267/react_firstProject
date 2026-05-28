import React from 'react'
import { IoIosMenu } from "react-icons/io";

function Header() {
  return (
    <>
        <div className='bg-white  fixed top-0 left-0 right-0'>
            <div className='max-w-[1150px] mx-auto'>
                <div className='flex flex-wrap justify-between items-center gap-3 p-5'>
                    <a href=""><img className='w-[180px]' src="https://themewagon.github.io/bigspring/images/logo.png" alt="logo" /></a>
                    <div className='hidden md:flex lg:flex'>
                        <ul className='flex gap-8 flex-wrap'>
                            <li className='text-[17px] text-[#0aa8a7] font-semibold'><a href="">Home</a></li>
                            <li className='text-[17px] hover:text-[#0aa8a7] font-semibold'><a href="">Blog</a></li>
                            <li className='text-[17px] hover:text-[#0aa8a7] font-semibold'><a href="">Pricing</a></li>
                            <li className='text-[17px] hover:text-[#0aa8a7] font-semibold'><a href="">Contact</a></li>
                            <li className='text-[17px] hover:text-[#0aa8a7] font-semibold'><a href="">FAQ</a></li>
                        </ul>
                    </div>
                    <div className='hidden md:flex lg:flex'>
                        <button className='text-[18px] text-white bg-[#0aa8a7] px-6 py-2 rounded-3xl'>Get Started</button>
                    </div>
                    <div className='flex md:hidden lg:hidden'>
                        <IoIosMenu className='text-2xl'/>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Header