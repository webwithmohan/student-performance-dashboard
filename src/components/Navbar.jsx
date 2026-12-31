import { Link } from 'react-router-dom'
import './Navbar.css'

const links = [
  { label: 'Overview', href: '#overview' },
  { label: 'Students', href: '#students' },
  { label: 'Courses', href: '#courses' },
  { label: 'Reports', href: '#reports' },
]

function Navbar() {
  return (
    <header className="dashboard-navbar">
      <Link className="dashboard-navbar__brand" to="#overview">
        <span className="dashboard-navbar__brand-mark" aria-hidden="true">
          SP
        </span>
        <span>Student Performance</span>
      </Link>

      <nav aria-label="Main navigation">
        <ul className="dashboard-navbar__links">
          {links.map((link, index) => (
            <li key={link.href}>
              <Link
                className={
                  index === 0
                    ? 'dashboard-navbar__link dashboard-navbar__link--active'
                    : 'dashboard-navbar__link'
                }
                to={link.href}
                aria-current={index === 0 ? 'page' : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar