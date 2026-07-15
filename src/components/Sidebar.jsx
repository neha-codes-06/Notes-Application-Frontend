function Sidebar(){
    return(
        <div className="w-64 h-screen bg-white shadow-lg p-6">
            <h1 className="text-2xl font-bold text-indigo-600 mb-10">Notes</h1>
            <ul className="space-y-4">
                <li className="bg-indigo-100 text-indigo-600 p-3 rounded-lg cursor-pointer">All Notes</li>
                <li className="cursor-pointer hover:text-indigo-600">Favorites</li>
                <li className="cursor-pointer hover:text-indigo-600" >Trash</li>
                <li className="cursor-pointer hover:text-indigo-600">Settings</li>
            </ul>
        </div>
    )

}
export default Sidebar