import React from 'react'
import NoteContext from "./context/noteContext";
import Noteitem from "./Noteitem"
import { useContext } from "react";
const Notes = () => {
  const context = useContext(NoteContext);
 console.log("Context:", context);
  const { notes} = context;
  return (
    <>
{notes.map((note) => (
  <Noteitem key={note._id} note={note} /> 
  
))}
    </>
  )
}

export default Notes

