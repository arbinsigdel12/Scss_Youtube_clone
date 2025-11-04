import React from "react";
import { FaHome } from "react-icons/fa";
import { MdOutlineAccountCircle, MdSubscriptions } from "react-icons/md";
import { SiYoutubeshorts } from "react-icons/si";

interface SidebarProps {
  isOpen: boolean;
  isCollapsed?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const links = [
    { name: "Home", icon: <FaHome /> },
    { name: "Shorts", icon: <SiYoutubeshorts /> },
    { name: "Subscriptions", icon: <MdSubscriptions /> },
    { name: "You", icon: <MdOutlineAccountCircle /> },
  ];

  return (
    <div className={`sidebar ${isOpen ? "" : "collapsed"}`}>
      <div className="sidebar__inner">
        <nav className="sidebar__links">
          {links.map(({ name, icon }) => (
            <div key={name} className="sidebar__item">
              <span className="sidebar__icon">{icon}</span>
              {isOpen && <span className="sidebar__text">{name}</span>}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
