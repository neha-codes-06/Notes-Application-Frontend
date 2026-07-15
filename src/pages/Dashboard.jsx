import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import NoteCard from "../components/NoteCard"
import {useEffect,useState} from "react"
import api from "../services/api"
import CreateNoteModal from "../components/CreateNoteModal"



function Dashboard(){
    const [search,setSearch]=useState("")
    const [notes,setNotes]=useState([])
    const [showModal,setShowModal]=useState(false)
    const [title,setTitle]=useState("")
    const [content,setContent]=useState("")
    const [selectedNoteId,setSelectedNoteId]=useState(null)

    const getNotes=async()=>{
        try{
            const token=localStorage.getItem("token")
            const response=await api.get("/notes",{
                headers:{
                    Authorization:`Bearer ${token}`

                }
            })
            setNotes(response.data)

        }catch (error){
            console.log(error)
        }

    }
     useEffect(()=>{
        getNotes()

    },[])
    const createNotes=async()=>{
        
        try{
            const token=localStorage.getItem("token")
            const response=await api.post("/notes",{
                title,
                content
                
            },
            {headers:{
                Authorization:`Bearer ${token}`
            }}
                
            )
            setShowModal(false)
            getNotes()


        }catch(error){
            console.log(error.response.data)
        }
    }
    const updateNote=async(id)=>{
        try{
            const token=localStorage.getItem("token")
            const response=await api.put(`/notes/${id}`,{
                title,
                content
                
            },
            {headers:{
                Authorization:`Bearer ${token}`
            }}
                
            )
            setSelectedNoteId(null)
            setShowModal(false)
            setTitle("");
            setContent("");
           
            getNotes()

        }catch(error){
            console.log(error)
        }

        
    }
    const deleteNote=async(id)=>{
        const confirmDelete=window.confirm("Are you sure you want to delete this note?")
        if(!confirmDelete) return;
        try{
            const token=localStorage.getItem("token")
            const response=await api.delete(`/notes/${id}`,
            {headers:{
                Authorization:`Bearer ${token}`
            }}
                
            )
            getNotes()

        }catch(error){
            console.log(error)
        }

    }
    const colors=[
        "bg-pink-100",
        "bg-blue-100",
        "bg-green-100",
        "bg-yellow-100",
        "bg-purple-100",
        "bg-orange-100",
        "bg-cyan-100",
        "bg-emerald-100",

    ]
    const filteredNotes=notes.filter((note)=>
        note.title.toLowerCase().includes(search.toLowerCase())||
    note.content.toLowerCase().includes(search.toLowerCase())
)

   
    return(
       <div className="flex bg-gray-100 min-h-screen">
        <Sidebar/>
        <div className="flex-1 p-8">
            <Navbar 
            search={search}
            setSearch={setSearch}
            />
            <div className="flex justify-end mb-6">
                <button className="bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700 transition"
                  onClick={()=>{setSelectedNoteId(null);setShowModal(true); setTitle(""); setContent("")}}>+New Note</button>
            </div>
<div className="grid grid-cols-3 gap-6">
    {filteredNotes.map((note,index)=>(
        <NoteCard 
        key={note._id}
        note={note}
        color={colors[index % colors.length]}
        setTitle={setTitle}
        setContent={setContent}
        setShowModal={setShowModal}
        setSelectedNoteId={setSelectedNoteId}
        deleteNote={deleteNote}
        />
    ))}
    </div>
        </div>
        {showModal && (<CreateNoteModal setShowModal={setShowModal}
        createNotes={createNotes}
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        updateNote={updateNote}
        selectedNoteId={selectedNoteId}
        setSelectedNoteId={setSelectedNoteId}
        
        />)}
        </div>

    )



}
export default Dashboard