import React, { useState, useContext } from 'react'
import Logo from "../assets/logo.png"
import { useNavigate } from 'react-router-dom'
import google from '../assets/google.png'
import { IoEyeOutline, IoEye } from "react-icons/io5";
import { authDataContext } from '../context/AuthContext';
import axios from 'axios';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../../utils/Firebase';
import { userDataContext } from '../context/UserContext';
import Loading from '../component/Loading';

function Login() {

    let [show,setShow] = useState(false)
    let [email,setEmail] = useState("")
    let [password,setPassword] = useState("")
    let {serverUrl} = useContext(authDataContext)
    let {getCurrentUser} = useContext(userDataContext)
    let [loading,setLoading] = useState(false)

    let navigate = useNavigate()

    const handleLogin = async (e) => {
        setLoading(true)
        e.preventDefault()
        try {
            let result = await axios.post(serverUrl + '/api/auth/login',{
                email,password
            },{withCredentials:true})

            setLoading(false)
            getCurrentUser()
            navigate("/")
        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    }

    const googlelogin = async () => {
        try {
            const response = await signInWithPopup(auth , provider)
            let user = response.user
            let name = user.displayName;
            let email = user.email

            await axios.post(serverUrl + "/api/auth/googlelogin",
                {name , email},
                {withCredentials:true}
            )

            getCurrentUser()
            navigate("/")
        } catch (error) {
            console.log(error)
        }
    }

    return (
    <div className='w-[100vw] h-[100vh] bg-gradient-to-l from-[#525050] to-[#85aeb9] text-[#ffffff] flex flex-col items-center justify-start'>

        <div className='w-[100%] h-[80px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer' onClick={()=>navigate("/")}>
            <img className='w-[40px]' src={Logo} alt="" />
            <h1 className='text-[22px] font-sans'>PaukShop</h1>
        </div>

        <div className='w-[100%] h-[100px] flex items-center justify-center flex-col gap-[10px]'>
            <span className='text-[25px] font-semibold'>Login Page</span>
            <span className='text-[16px]'>Welcome to PaukShop, Place your order</span>
        </div>

        {/* Animated Border Wrapper */}
        <div className="animated-border max-w-[600px] w-[90%] h-[500px]">
            <div className="w-full h-full rounded-lg flex items-center justify-center">

                <form onSubmit={handleLogin} className='w-[90%] h-[90%] flex flex-col items-center justify-start gap-[20px]'>

                    <div className='w-[90%] h-[50px] bg-[#090b0bae] rounded-lg flex items-center justify-center gap-[10px] py-[20px] cursor-pointer' onClick={googlelogin}>
                        <img src={google} alt="" className='w-[20px]'/>
                        Login account with Google
                    </div>

                    <div className='w-[100%] h-[20px] flex items-center justify-center gap-[10px]'>
                        <div className='w-[40%] h-[1px] bg-[#2e7794]'></div>
                        OR
                        <div className='w-[40%] h-[1px] bg-[#96969635]'></div>
                    </div>

                    <div className='w-[90%] h-[400px] flex flex-col items-center justify-center gap-[15px] relative'>

                        <input
                        type="text"
                        className='w-[100%] h-[50px] border-[2px] border-[#0b92e0] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold'
                        placeholder='Email'
                        required
                        onChange={(e)=>setEmail(e.target.value)}
                        value={email}
                        />

                        <input
                        type={show?"text":"password"}
                        className='w-[100%] h-[50px] border-[2px] border-[#0b92e0] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold'
                        placeholder='Password'
                        required
                        onChange={(e)=>setPassword(e.target.value)}
                        value={password}
                        />

                        {!show && <IoEyeOutline className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] bottom-[57%]' onClick={()=>setShow(prev => !prev)}/>}
                        {show && <IoEye className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] bottom-[57%]' onClick={()=>setShow(prev => !prev)}/>}

                        <button className='w-[100%] h-[50px] bg-[#3c3cb0] rounded-lg flex items-center justify-center mt-[20px] text-[17px] font-semibold'>
                            {loading ? <Loading/> : "Login"}
                        </button>

                        <p className='flex gap-[10px]'>
                            You haven't any account?
                            <span className='text-[#4dff00cf] text-[17px] font-semibold cursor-pointer' onClick={()=>navigate("/signup")}>
                                Create New Account
                            </span>
                        </p>

                    </div>
                </form>

            </div>
        </div>

    </div>
    )
}

export default Login
