import React from 'react'

function Footer() {
  return (
    <>
        <div className='bg-[#edf6f5]'>
            <div className='max-w-[1150px] mx-auto p-5 text-center sm:text-left md:text-left lg:text-left'>
                <div className='block sm:flex md:flex lg:flex flex-wrap justify-center items-center gap-3 my-10'>
                    <div className='w-[100%] sm:w-[24%] md:w-[24%] lg:w-[24%] my-3'>
                        <p className='text-[25px] font-semibold py-4'>Company</p>
                        <p className='text-[#333] py-1'>Pricing</p>
                        <p className='text-[#333] py-1'>Quick Start</p>
                    </div>
                    <div className='w-[100%] sm:w-[24%] md:w-[24%] lg:w-[24%] my-3'>
                        <p className='text-[25px] font-semibold py-4'>Product</p>
                        <p className='text-[#333] py-1'>Features</p>
                        <p className='text-[#333] py-1'>Platform</p>
                        <p className='text-[#333] py-1'>Pricing</p>
                    </div>
                    <div className='w-[100%] sm:w-[24%] md:w-[24%] lg:w-[24%] my-3'>
                        <p className='text-[25px] font-semibold py-4'>Support</p>
                        <p className='text-[#333] py-1'>FAQ</p>
                        <p className='text-[#333] py-1'>Privacy Policy</p>
                        <p className='text-[#333] py-1'>Terms & Conditions</p>
                    </div>
                    <div className='w-[100%] sm:w-[24%] md:w-[24%] lg:w-[24%] my-3'>
                        <a href=""><img className='w-[180px]' src="https://themewagon.github.io/bigspring/images/logo.png" alt="logo1" /></a>
                        <p className='text-[#333] py-1'>Lorem ipsum dolor sit amet, consectetur elit. Consjat tristique eget amet, tempus eu at cttur.</p>
                    </div>
                </div>
                <hr />
                <div className='text-center my-2'>
                    <p className='text-[#333] py-4'>Designed and Developed By Themefisher • Distributed by ThemeWagon</p>
                </div>
            </div>
        </div>
    </>
  )
}

export default Footer