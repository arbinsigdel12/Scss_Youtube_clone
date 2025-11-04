import React from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaPlus, FaYoutube } from "react-icons/fa";
import { IoIosNotifications, IoIosSearch } from "react-icons/io";
import { MdOutlineAccountCircle } from "react-icons/md";

interface NavbarProps {
  toggleSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleSidebar }) => {
  return (
    <nav className="navbar">
      <div className="navbar__content">
        <div className="navbar__left">
          <div className="navbar__hamburger" onClick={toggleSidebar}>
            <GiHamburgerMenu />
          </div>
          <div className="navbar__logo">
            <FaYoutube />
            <span>MyTube</span>
          </div>
        </div>

        <div className="navbar__center">
          <div className="navbar__search">
            <input type="text" placeholder="Search" />
            <button>
              <IoIosSearch />
            </button>
          </div>
        </div>

        <div className="navbar__right">
          <div className="navbar__create">
            <div className="navbar__create-icon">
              <FaPlus />
            </div>
            <div className="navbar__create-text">Create</div>
          </div>
          <div className="navbar__notification">
            <IoIosNotifications />
          </div>
          <div className="navbar__account">
            <MdOutlineAccountCircle />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
