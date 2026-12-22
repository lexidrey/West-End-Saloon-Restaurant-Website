import { NavLink } from "react-router-dom";

function Navigation() {
  return (
    <nav id="nav-bar">
      <ul className="nav-links">
        <li>
          <NavLink to="/">HOME</NavLink>
        </li>
        <li>
          <NavLink to="/food">FOOD</NavLink>
        </li>
        <li>
          <NavLink to="/drinks">DRINKS</NavLink>
        </li>
        <li>
          <NavLink to="/desserts">DESSERTS</NavLink>
        </li>
        <li>
          <NavLink to="/gallery">GALLERY</NavLink>
        </li>
        <li>
          <NavLink to="/about">ABOUT</NavLink>
        </li>
        <li>
          <NavLink to="/contact">CONTACT</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
