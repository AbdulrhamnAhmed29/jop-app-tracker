import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <div className="bg-stone-900 text-amber-100 shadow-md">
            <nav className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 py-3">
                {/* Logo */}
                <div className="logo mb-2 text-2xl italic font-bold">
                    <Link to="/">Job Application</Link>
                </div>

                {/* Links */}
                <ul className="flex gap-6 text-lg">
                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive ? "text-amber-400 font-semibold" : "hover:text-amber-400"
                            }
                        >
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/add"
                            className={({ isActive }) =>
                                isActive ? "text-amber-400 font-semibold" : ""
                            }
                        >
                            Add Job
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default Navbar;
