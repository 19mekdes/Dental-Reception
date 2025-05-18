import React from 'react';
import { FaBell, FaUser } from 'react-icons/fa';

const Header = ({ alerts }) => {
  return (
    <header className="reception-header">
      <h1> Dental - Reception</h1>
      <div className="header-controls">
        <button className="notification-btn">
          <FaBell /> <span className="badge">{alerts.length}</span>
        </button>
        <div className="user-profile">
          <FaUser /> Receptionist
        </div>
      </div>
    </header>
  );
};

export default Header;