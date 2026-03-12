import React, { use } from 'react';
import { NavLink } from 'react-router';
import { AuthContext } from './Context/AuthContext';

const Nav = () => {
    const {user,logOut} = use(AuthContext)
    const handleLogOut =()=>{
        logOut().then(()=>{
            console.log("LogOut Successful")
        }).catch(err=>{
            console.log(err)
        })
    }
    const link = <>
        <NavLink to={'/'}><li>Home</li></NavLink>
        <NavLink to={'/login'}><li>Login</li></NavLink>
        <NavLink to={'/register'}><li>Register</li></NavLink>
        <NavLink to={'/deshboard'}><li>DeshBoard</li></NavLink>
        <NavLink to={'/order'}><li>Order</li></NavLink>
        <NavLink to={'/products'}><li>Products</li></NavLink>
    </>
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 flex gap-4">
                    {
                        link
                    }
                </ul>
            </div>
            <div className="navbar-end">
                {
                    user?
                    <NavLink onClick={handleLogOut} className="btn" to={'/login'}>LogOut</NavLink> :
                    <NavLink  className="btn" to={'/login'}>LogIn</NavLink>
                }
                
            </div>
        </div>
    );
};

export default Nav;