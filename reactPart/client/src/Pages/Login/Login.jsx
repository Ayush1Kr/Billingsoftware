import React, { useContext, useState } from 'react'
import './Login.css'
import toast from 'react-hot-toast';
import { login } from '../../service/AuthService';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

const Login = () => {
    const  {setAuthData} = useContext(AppContext);
    const navigate = useNavigate();
    const [loading, setloading] = useState(false);
    const [data, setdata] = useState({
        email: "",
        password: ""
    })

    const onchangeHandler = (e) =>{
        const name = e.target.name;
        const value = e.target.value;

        setdata((data) => ({...data,[name]: value}))
    }

    const onsubmitHandler = async (e) => {
        e.preventDefault();
        setloading(true);
        try {

            const response =await login(data);

            if(response.status===200){
                toast.success("Login successful");
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("role", response.data.role);
                setAuthData(response.data.token,response.data.role);
                navigate("/dashboard");
            }
            
        } catch (error) {
            console.log(error);
            toast.error("Email/password Invalid");
        }finally {
            setloading(false);
        }

    }

  return (
    <div className="bg-light d flex align-items-center justify-content-center vh-100 login-background">
        <div className="card shoadow-lg w-100" style={{maxWidth: '480px'}}>
            <div className="card-body">
                <div className="text-center">
                    <h1 className="card-title">Sign In</h1>
                    <p className="card-text text-muted">
                        Sign in below to access your account
                    </p>
                </div>
                <div className="mt-4">
                    <form onSubmit={onsubmitHandler}>
                        <div className="mb-4">
                            <label htmlFor="email" className="form-label text-muted">
                                Email address
                            </label>
                            <input type="text" name="email" id="email" 
                            placeholder="yourname@example.com"
                            className='form-control'
                            onChange={onchangeHandler}
                            value={data.email}
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="form-label text-muted">
                                Password
                            </label>
                            <input type="password" name="password" id="password" 
                            placeholder="***********"
                            className='form-control'
                            onChange={onchangeHandler}
                            value={data.password}/>
                        </div>
                        <div className="d-grid">
                            <button type='submit' className="btn btn-dark btn-lg" disabled={loading}>
                                {loading ? "Loading..." :"Sign In"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login