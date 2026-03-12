import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from './Context/AuthContext';

const Login = () => {
    const {signIn} = use(AuthContext);
    const handleSignIn =(e)=>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        signIn(email, password)
        .then(res=>{
            console.log(res)
        }).catch(err=>{
            console.log(err)
        })
    }
    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl  mx-auto mt-2">
            <h1 className="text-center text-3xl font-bold">LogIn now!</h1>
            <div className="card-body">
                <form onSubmit={handleSignIn} className="fieldset">
                    <label className="label">Email</label>
                    <input type="email" className="input" placeholder="Email" name='email' />
                    <label className="label">Password</label>
                    <input type="password" className="input" placeholder="Password" name='password' />
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Login</button>
                </form>
                <p>If you are new, please <Link to={'/register'} className='underline text-blue-500'>Register</Link></p>
            </div>
        </div>
    );
};

export default Login;