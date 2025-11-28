import React from 'react'
import { socialImgs } from '../constants'

const Footer = () => {
  return (
    <footer className='footer'>
      <div className='footer-container'>
        <div className='flex flex-col justify-center items-center'>
            <a href="/">Visit My Blog</a>
        </div>
        <div className='socials'>
            {socialImgs.map((img)=>(
                <a className='icon' target='_blank' href={img.url} key={img.url}>
                    <img src={img.imgPath}/>
                </a>
            ))}

        </div>
        <div className='flex flex-col justify-center'>
            <p className='flex flex-col justify-center'>
                ©{new Date().getFullYear()} Abdelhadi | Hammaz. All rights reserved.
            </p>

        </div>
      </div>
    </footer>
  )
}

export default Footer
