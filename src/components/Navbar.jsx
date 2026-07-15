import profile from "../assets/profile.jpg"
function Navbar({search,setSearch}){
    return(
        <div className="flex justify-between items-center mb-8">
            <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search notes..." className="w-96 border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"/>
            <div className="flex items-center gap-4">
                <img src={profile} alt="Profile" className="w-10 h-10 rounded-full"/>
                <span className="font-semibold">Hi👋</span>
            </div>
        </div>
    )
    }
export default Navbar