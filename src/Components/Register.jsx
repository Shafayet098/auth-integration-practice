import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from './Context/AuthContext';

const Register = () => {
    const {signUp} = use(AuthContext)

    const handleSignUp =(e)=>{
        e.preventDefault();
        // const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        // console.log(name, email, password)
        signUp(email, password)
        .then(res=>{
            console.log(res)
        }).catch(err=>{
            console.log(err)
        })
    }
    return (

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl  mx-auto mt-2">
            <h1 className="text-center text-3xl font-bold">SignUp now!</h1>
            <div className="card-body">
                <form onSubmit={handleSignUp} className="fieldset">
                    <label className="label">Name</label>
                    <input type="text" className="input" placeholder="Name" name='name' />
                    <label className="label">Email</label>
                    <input type="email" className="input" placeholder="Email" name='email' />
                    <label className="label">Password</label>
                    <input type="password" className="input" placeholder="Password" name='password' />
                    <button className="btn btn-neutral mt-4">SignUp</button>
                </form>
                <p>If you have already an account, please <Link  to={'/login'} className='underline text-blue-500'>Login</Link></p>
            </div>
        </div>
    );
};

export default Register;