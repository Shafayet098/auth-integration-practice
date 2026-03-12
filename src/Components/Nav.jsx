import React from 'react';
import { NavLink } from 'react-router';

const Nav = () => {
    const link = <>
        <NavLink to={'/'}><li><a>Home</a></li></NavLink>
        <NavLink to={'/login'}><li><a>Login</a></li></NavLink>
        <NavLink to={'/register'}><li><a>Register</a></li></NavLink>
        <NavLink to={'/deshboard'}><li><a>DeshBoard</a></li></NavLink>
        <NavLink to={'/order'}><li><a>Order</a></li></NavLink>
        <NavLink to={'/products'}><li><a>Products</a></li></NavLink>
    </>
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {
                        link
                    }
                </ul>
            </div>
            <div className="navbar-end">
                <NavLink to={'/login'}><a className="btn">Login</a></NavLink>
            </div>
        </div>
    );
};

export default Nav;