import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="main-nav">
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/artworks" className={({ isActive }) => isActive ? 'active' : ''}>
            Artworks
          </NavLink>
        </li>
        <li>
          <NavLink to="/hobbies" className={({ isActive }) => isActive ? 'active' : ''}>
            Hobbies
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
