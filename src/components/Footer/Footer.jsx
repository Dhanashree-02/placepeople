import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import "./Footer.css"; 

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand brand--footer">
            {/* <img src="/images/logo.svg" alt="Logo" height="28" /> */}
            <span>PlacePeople</span>
          </div>
          <p>We design brands and build modern websites that convert. Strategy → Design → Development.</p>
          <div className="socials">
            <a href="#" aria-label="Facebook"><FaFacebookF/></a>
            <a href="#" aria-label="Instagram"><FaInstagram/></a>
            <a href="#" aria-label="Twitter"><FaTwitter/></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn/></a>
          </div>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/work">Work</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><Link to="/services">Branding</Link></li>
            <li><Link to="/services">Web Design</Link></li>
            <li><Link to="/services">Development</Link></li>
            <li><Link to="/services">SEO & Growth</Link></li>
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <p>Email: hello@placepeople.studio<br/>Phone: +91 90000 00000</p>
          <Link to="/contact" className="btn btn-primary">Start a Project</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <small>© {new Date().getFullYear()} PlacePeople Studio. All rights reserved.</small>
        </div>
      </div>
    </footer>
  )
}