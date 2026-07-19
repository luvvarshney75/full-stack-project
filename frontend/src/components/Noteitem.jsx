import React from 'react'
// import NoteContext from "./context/noteContext";
// import Noteitem from "./Noteitem"
// import { useContext } from "react";
const Noteitem = (props) => {
//    const context = useContext(NoteContext);
//  console.log("Context:", context);
//   const { notes, setnotes } = context;
const {note} =props;
  return (
    <div>
       
      <div className="card" style={{"width": "18rem"}}>

  <div className="card-body">
    <h5 className="card-title">{note.title}</h5>
    <p className="card-text">{note.description}</p>
  
  </div>
</div>

    </div>
  )
}

export default Noteitem
