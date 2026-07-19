import React, { useContext, useEffect } from "react";
import NoteContext from "./context/noteContext";

const About = () => {
  const { state} = useContext(NoteContext);


  return (
    <div>
      <h1>
        This is about {state.name} and he is in class {state.class}
      </h1>
    </div>
  );
};

export default About;
