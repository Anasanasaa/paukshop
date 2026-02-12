import React, { useState, useContext } from 'react'
import Logo from "../assets/logo.png"
import { useNavigate } from 'react-router-dom'
import google from '../assets/google.png'
import { IoEyeOutline, IoEye } from "react-icons/io5";
import { authDataContext } from '../context/AuthContext';
import axios from 'axios'
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../../utils/Firebase';
import { userDataContext } from '../context/UserContext';
import { toast } from 'react-toastify';
import Loading from '../component/Loading';

function Registration() {

    let [show,setShow] = useState(false)
    let {serverUrl} = useContext(authDataContext)
    let [name,setName] = useState("")
    let [email,setEmail] = useState("")
    let [password,setPassword] = useState("")
    let {getCurrentUser} = useContext(userDataContext)
    let [loading,setLoading] = useState(false)

    let navigate = useNavigate()

    const handleSignup = async (e) => {
        setLoading(true)
        e.preventDefault()
        try {
            await axios.post(serverUrl + '/api/auth/registration',{
                name,email,password
            },{withCredentials:true})

            getCurrentUser()
            navigate("/")
            toast.success("User Registration Successful")
            setLoading(false)

        } catch (error) {
            console.log(error)
            toast.error("User Registration Failed")
            setLoading(false)
        }
    }

    const googleSignup = async () => {
        try {
            const response = await signInWithPopup(auth , provider)
            let user = response.user

            await axios.post(
                serverUrl + "/api/auth/googlelogin",
                { name: user.displayName, email: user.email },
                { withCredentials:true }
            )

            getCurrentUser()
            navigate("/")
            toast.success("User Registration Successful")

        } catch (error) {
            console.log(error)
            toast.error("User Registration Failed")
        }
    }

  return (
    <div className='w-[100vw] h-[100vh] bg-gradient-to-l from-[#525050] to-[#85aeb9] text-[#ffffff] flex flex-col items-center justify-start'>

      <div className='w-[100%] h-[80px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer' onClick={()=>navigate("/")}>
        <img className='w-[40px]' src={Logo} alt="" />
        <h1 className='text-[22px] font-sans'>PaukShop</h1>
      </div>

      <div className='w-[100%] h-[100px] flex items-center justify-center flex-col gap-[10px]'>
        <span className='text-[25px] font-semibold'>Registration Page</span>
        <span className='text-[16px]'>Welcome to PaukShop, Place your order</span>
      </div>

      {/* Animated Border Wrapper */}
      <div className="animated-border max-w-[600px] w-[90%] h-[500px]">
        <div className="w-full h-full rounded-lg flex items-center justify-center">

          <form onSubmit={handleSignup} className='w-[90%] h-[90%] flex flex-col items-center justify-start gap-[20px]'>

            <div className='w-[90%] h-[50px] bg-[#20282aae] rounded-lg flex items-center justify-center gap-[10px] py-[20px] cursor-pointer' onClick={googleSignup}>
              <img src={google} alt="" className='w-[20px]'/>
              Registration with Google
            </div>

            <div className='w-[100%] h-[20px] flex items-center justify-center gap-[10px]'>
              <div className='w-[40%] h-[1px] bg-[#7ab8c9]'></div>
              OR
              <div className='w-[40%] h-[1px] bg-[#e69999]'></div>
            </div>

            <div className='w-[90%] h-[400px] flex flex-col items-center justify-center gap-[15px] relative'>

              <input
                type="text"
                className='w-[100%] h-[50px] border-[2px] border-[#0b92e0] rounded-lg bg-transparent px-[20px]'
                placeholder='UserName'
                required
                onChange={(e)=>setName(e.target.value)}
                value={name}
              />

              <input
                type="text"
                className='w-[100%] h-[50px] border-[2px] border-[#0b92e0] rounded-lg bg-transparent px-[20px]'
                placeholder='Email'
                required
                onChange={(e)=>setEmail(e.target.value)}
                value={email}
              />

              <input
                type={show?"text":"password"}
                className='w-[100%] h-[50px] border-[2px] border-[#0b92e0] rounded-lg bg-transparent px-[20px]'
                placeholder='Password'
                required
                onChange={(e)=>setPassword(e.target.value)}
                value={password}
              />

              {!show && <IoEyeOutline className='absolute right-[5%] cursor-pointer' onClick={()=>setShow(!show)}/>}
              {show && <IoEye className='absolute right-[5%] cursor-pointer' onClick={()=>setShow(!show)}/>}

              <button className='w-[100%] h-[50px] bg-[#3c3cb0] rounded-lg mt-[20px] font-semibold'>
                {loading ? <Loading/> : "Create Account"}
              </button>

              <p className='flex gap-[10px]'>
                You have any account?
                <span className='text-[#20ee19] cursor-pointer' onClick={()=>navigate("/login")}>
                  Login
                </span>
              </p>

            </div>
          </form>

        </div>
      </div>

    </div>
  )
}
 export default Registration
