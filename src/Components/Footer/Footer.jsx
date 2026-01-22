import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo2} alt=""/>
                <p>Bringing delicious food closer to you. We partner with trusted restaurants to deliver fresh, high-quality meals straight to your doorstep. Fast delivery, easy ordering, and great taste — all in one place.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt=""/>
                    <img src={assets.twitter_icon} alt=""/>
                    <img src={assets.linkedin_icon} alt=""/>
                </div>

            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                 <ul>
                    <li>+91-948-957-4982</li>
                    <li>foodigo@gmail.com</li>
                 </ul>

            </div>
        </div>
        <hr/>
        <p className='footer-copyright'>Copyright © 2026 Foodido. All rights reserved.</p>
      
    </div>
  )
}

export default Footer
