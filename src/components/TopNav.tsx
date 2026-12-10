import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../../css/topnav.css';

const NAV_LINKS = [
    { to: '/work', label: 'Work' },
    { to: '/projects', label: 'Projects' },
    { to: '/off-hours', label: 'Off Hours' },
    { to: '/contact', label: 'Contact' },
];

function TopNav() {
    return (
        <header className="topnav">
            <div className="topnav__inner">
                <Link to="/" className="topnav__name">Armando Locay</Link>
                <nav className="topnav__links" aria-label="Main">
                    {NAV_LINKS.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) => `topnav__link${isActive ? ' topnav__link--active' : ''}`}
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    );
}

export default TopNav;
