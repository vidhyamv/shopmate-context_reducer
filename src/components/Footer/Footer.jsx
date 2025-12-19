import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <span className="footer-text">© 2023 <Link to="/" className="hover:underline">Cinemate</Link>. All Rights Reserved.</span>
      <ul className="social-apps">
        <li>
          <a href="" target='_blank' className="instagram" rel="noreferrer">Instagram</a>
        </li>
        <li>
          <a href="#" target='_blank' className="linkedin" rel="noreferrer">LinkedIn</a>
        </li>
        <li>
          <a href="#" target='_blank' className="twitter" rel="noreferrer">Twitter</a>
        </li>
        <li>
          <a href="#" target='_blank' className="youtube" rel="noreferrer">YouTube</a>
        </li>
      </ul>
    </footer>
  )
}

export default Footer
