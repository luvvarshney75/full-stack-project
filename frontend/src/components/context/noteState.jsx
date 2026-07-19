import React, { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {

 const initialnote=[{
    "_id": "6a5ca85208cc95b9ac7f4b61",
    "user": "6a5888ba9db01ced88bf2e75",
    "title": "chole ki kahani",
    "description": "bhatura pasand hai",
    "tag": "General",
    "__v": 0
  },
  {
    "_id": "6a5ca85608cc95b9ac7f4b62",
    "user": "6a5888ba9db01ced88bf2e75",
    "title": "chole ki kahani",
    "description": "bhatura pasand hai",
    "tag": "General",
    "__v": 0
  },
  {
    "_id": "6a5ca85708cc95b9ac7f4b63",
    "user": "6a5888ba9db01ced88bf2e75",
    "title": "chole ki kahani",
    "description": "bhatura pasand hai",
    "tag": "General",
    "__v": 0
  }]

 const [notes, setnotes] = useState(initialnote)

  return (
    <NoteContext.Provider value={{notes,setnotes}}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;