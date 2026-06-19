//import StudentCard from "./components/StudentCard";
import "./App.css"
import Counter from "./components/Counter";
import { useState } from "react";

function App(){
    const[isShow,setIsShow]= useState(true)
    return(
      <div>
      {isShow && <Counter/>}
      <button  className="toggle-btn" onClick={()=>{setIsShow(!isShow)}}>
        {isShow?"Hide":"Show"}
      </button>
      </div>
    )
}

export default App;