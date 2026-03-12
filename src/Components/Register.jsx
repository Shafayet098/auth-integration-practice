import React from 'react';
import { Link } from 'react-router';

const Register = () => {
    return (

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl  mx-auto mt-2">
            <h1 className="text-center text-3xl font-bold">SignUp now!</h1>
            <div className="card-body">
                <form className="fieldset">
                    <label className="label">Name</label>
                    <input type="text" className="input" placeholder="Name" />
                    <label className="label">Email</label>
                    <input type="email" className="input" placeholder="Email" />
                    <label className="label">Password</label>
                    <input type="password" className="input" placeholder="Password" />
                    <button className="btn btn-neutral mt-4">SignUp</button>
                </form>
                <p>If you have already an account, please <Link  to={'/login'} className='underline text-blue-500'>Login</Link></p>
            </div>
        </div>
    );
};

export default Register;