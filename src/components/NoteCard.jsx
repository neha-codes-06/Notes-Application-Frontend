import {FaEdit,FaTrash} from "react-icons/fa";

function NoteCard({note,color,setTitle,setContent,setSelectedNoteId,setShowModal,deleteNote}){
    return(
        <div className={`${color} rounded-2xl shadow-lg p-5 hover:shadow-xl hover:-translate-y-1  transition-all duration-300`}>

            <h2 className="text-xl font-bold mb-3">{note.title}</h2>
            <p className="text-gray-600 mb-6">{note.content} </p>
            <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">12 Jul 2026</span>

            <div className="flex gap-4">
                <FaEdit onClick={()=>{
                    setSelectedNoteId(note._id);
                    setTitle(note.title);
                    setContent(note.content);
                    setShowModal(true)
                }}className="text-blue-600 cursor-pointer"/>
                <FaTrash 
                onClick={()=>{
                    deleteNote(note._id)
                }} className="text-red-600 cursor-pointer"/>

                    </div>

            </div>
            </div>
    )

}
export default NoteCard