import React from 'react'

function Contact() {
  return (
    <>
    <section className="contact-section mt-5">
        <div className="container">
            <h2 className="section-title">Keep In Touch With Us!</h2>
            <p className="section-subtitle">
                Be the first to know about new skincare launches, exclusive offers, and <br /> expert beauty tips for radiant skin.
            </p>

            <div className="row contact-boxes">
                {/* Address */}
                <div className="contact-col">
                    <div className="contact-box bg-transparent border-0">
                        <i className="ri-map-pin-line icon"></i>
                        <h5>Address</h5>
                        <p>Rendom IT Solutions, 2nd Floor, Siddharth Complex,</p>
                        <p className="mb-4">Alkaouri, Vadodara, Gujarat - 48009</p>
                        <a href="https://maps.app.goo.gl/2XwiSp3JK3V6Fcg4As" target="_blank" rel="nooopener noreferrer" className='link'>Get Direction</a>
                    </div>
                </div>

                {/* Contact */}
                <div className="contact-col">
                    <div className="contact-box bg-transparent border-0">
                        <i className="ri-phone-line icon">
                            <h5>Contact</h5></i>
                            <p><strong>Mobile:</strong> +91 98765 43210</p>
                            <p><strong>Hotline:</strong> 1800 123 4567</p>
                            <p><strong>E-mail:</strong> support@renom.com</p>
                    </div>
                </div>

                {/* Hours */}
                <div className="contact-col">
                    <div className="contact-box bg-transparent border-0">
                        <i className="ri-time-line icon">
                            <h5>Hour of operation</h5></i>
                            <p><strong>Mon - Fri:</strong> 09:30 - 20:00</p>
                            <p><strong>Sat - Sun:</strong> 09:30 - 21:00</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <div className="contact-page">

        {/* Map Section */}
        <section className="map-section container">
            <iframe 
            title='Our Location'
            className='map rounded'
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d236213.0035246995!2d73.00827044332871!3d22.322336995982667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8ab91a3ddab%3A0xac39d3bfe1473fb8!2sVadodara%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1751970121042!5m2!1sen!2sin">
            </iframe>
        </section>

        {/* Contact Form Section */}
        <section className="message-section">
            <h2 className="form-title">Send A Message</h2>
            <form className="contact-form">
                <div className="row">
                    <input type="text" placeholder="Name" className="input" />
                    <input type="email" placeholder="Email" className="input" />
                </div>
                <div className="row">
                    <textarea placeholder="Message" className="textarea"></textarea>
                </div>
                <div className="submit-wrapper">
                <button type="submit" className="btn px-5">Submit</button>
                </div>
            </form>
        </section>
    </div>
    </>
  )
}

export default Contact