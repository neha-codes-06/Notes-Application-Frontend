import {Link} from "react-router-dom"
import api from "../services/api"
import {useState} from "react"
import {useNavigate} from "react-router-dom"
const Login = () => {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    

    const navigate=useNavigate()
   
    const handleLogin=async(e)=>{
         console.log("button clicked")
        e.preventDefault();
        
        try{
            console.log("Before")
            const response=await api.post("/login",{
                email,password,
            })
            localStorage.setItem("token",response.data.token)

            navigate("/dashboard")
            console.log(response.data)
        }catch(error){
            console.log(error.response)

        }
    }
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
<div className="bg-white p-10 rounded-2xl w-[400px]">
    <h1 className="text-3xl font-bold text-center mb-2">Welcome Back</h1>
    <p className="text-gray-500 text-center mb-8">Login to your notes app</p>
    <form className="space-y-5" onSubmit={handleLogin}>
        <input type="email" placeholder="Enter your Email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"/>
        <input type="password" placeholder="Enter your Password" value={password} onChange={(e)=>setPassword(e.target.value)}className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500" />
        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition">Login</button>
        </form>
        <p className="text-center mt-6 text-gray-600">Dont't have an account?{" "}<span className="text-indigo-600 cursor-pointer"><Link to="/register">Register</Link></span></p>
</div>

    </div>
  )
}

export default Login
