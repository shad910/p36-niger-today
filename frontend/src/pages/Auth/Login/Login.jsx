import React from 'react';
import { useNavigate } from 'react-router';
import hero from '../../../assets/Frame 2.png';

const Login = () => {

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        const data = {
            email: formData.get('email'),
            password: formData.get('password')
        };

        const post = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/v1/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const result = await response.json();
                console.log(result);

                navigate('/co');
            } catch (error) {
                console.error('Error:', error);
            }
        };

        post();
      
    }

    return (
        <section className=" flex">
            <div className='hidden md:flex flex-1'>
                <img src={hero} alt="Hero" className="w-full h-screen " />
            </div>

            <div className='flex-1 md:flex justify-center items-center'>
                <div className="card xl:w-1/2 shrink-0">
                    <div className="card-body space-y-2.5">
                        <div className='space-y-1'>
                            <h3 className='text-3xl font-bold'>Welcome back</h3>
                            <p className='text-[#64748B]'>Log in to manage your customers.</p>
                        </div>
                        <form onSubmit={handleSubmit} className="fieldset">
                            <div className="mb-2">
                                <label className="label">Email or username</label>
                                <input name="email" type="email" className="input" placeholder="Email" />
                            </div>
                            <div className="mb-2">
                                <label className="label">Password</label>
                                <input name="password" type="password" className="input" placeholder="Password" />
                            </div>
                            <div className='text-right mr-3.5'><a className="link link-hover">Forgot password?</a></div>
                            <button type="submit" className="btn btn-primary mt-2">Login</button>
                        </form>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Login;