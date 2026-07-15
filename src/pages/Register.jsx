
import {Link} from "react-router-dom"

import api from "../services/api"
import {useState} from "react"
import {useNavigate} from "react-router-dom"

const Register = () => {
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const navigate=useNavigate()
    console.log("button clicked")
    const handleRegister=async(e)=>{
        e.preventDefault()
        try{
            const response=await api.post("/register",{
                name,
                email,
                password
            })
            alert(response.data.message)
            navigate("/login")
        }catch(error){
            console.log(error)

        }
    }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
<div className="bg-white p-10 rounded-2xl w-[400px]">
    <h1 className="text-3xl font-bold text-center mb-2">Create Your Account</h1>
    <p className="text-gray-500 text-center mb-8">Organize your ideas effortlessly</p>
    <form className="space-y-5" onSubmit={handleRegister}>
        <input type="name" placeholder="Enter your Name" value={name} onChange={(e)=>setName(e.target.value)} classname="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"/>
        <input type="email" placeholder="Enter your Email" value={email} onChange={(e)=>setEmail(e.target.value)} classname="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"/>
        <input type="password" placeholder="Enter your Password" value={password} onChange={(e)=>setPassword(e.target.value)} classname="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500" />
        <button type="submit"className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition">Register</button>
        </form>
        <p className="text-center mt-6 text-gray-600">Already have an account?{" "}<span className="text-indigo-600 cursor-pointer"><Link to="/login">Login</Link></span></p>
</div>

    </div>
  )
}

export default Register

