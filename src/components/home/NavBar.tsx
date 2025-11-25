import { FC } from 'react';
import { NavLink, NavLinkProps } from 'react-router-dom';
import shareBiteLogo from '../../assets/shareBiteLogo.svg';

const NavBar: FC = () => {
  return (
    <header className="navBar">
      <div className="nav_logo-links">
        <div className="logo_box">
          <img className="logo" src={shareBiteLogo} alt="ShareBite Logo" />
        </div>

        <div className="nav_links">
          <NavLink
            className={({ isActive }: { isActive: boolean }) =>
              isActive ? 'active_link' : ''
            }
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }: { isActive: boolean }) =>
              isActive ? 'active_link' : ''
            }
            to="/about"
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }: { isActive: boolean }) =>
              isActive ? 'active_link' : ''
            }
            to="/contact"
          >
            Contact
          </NavLink>
        </div>
      </div>

      <div className="login-register_options">
        <NavLink className="login_btn" to="/auth/login">
          Login
        </NavLink>
        <div className="register_btn">
          <NavLink to="/auth">Register</NavLink>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
