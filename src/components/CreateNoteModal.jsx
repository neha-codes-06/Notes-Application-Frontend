import { useState } from "react"

function CreateNoteModal({setShowModal,createNotes,title,setTitle,content,setContent,updateNote,selectedNoteId,setSelectedNoteId}){
    
    return(
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-xl w-[450px]">
                <h2 className="text-2xl font-bold mb-5 ">Create New Note</h2>
                <input type="text" placeholder="Enter Title" className="w-full border p-3 rounded-lg mb-4 "value={title} onChange={(e)=>setTitle(e.target.value)}/>
                <textarea placeholder="Write your note....." className="w-full border p-3 rounded-lg h-40 mb-5" value={content} onChange={(e)=>setContent(e.target.value)}></textarea>
                <div className="flex justify-end gap-3">
                    <button className="bg-red-600 p-3 border rounded-lg border-none text-white" onClick={()=>setShowModal(false)}>Cancel</button>
                        <button className="bg-indigo-600 p-3 border rounded-lg border-none text-white" onClick={()=>{
                            if(selectedNoteId)
                                {updateNote(selectedNoteId)}
                            else{createNotes()}}}>Save</button>
                </div>
            </div>

            </div>
    )

}

export default CreateNoteModal

