import { useState } from "react";

function Counter(){
    const[count,setCount] = useState(0)
    const onIncrementBtn=()=>{
        setCount(count+1)
    }
    const onResetBtn=()=>{
        setCount(0)
    }
    const onDecrementBtn=()=>{
        setCount(count-1)
    }
    return(
        <div className="counter-container">
            <h1>Counter</h1>
            <h1 className="count-value">{count}</h1>
            <div className="btn-group">
                <button className="increment" onClick={onIncrementBtn}>Increment</button>
                <button  className="reset" onClick={onResetBtn}>Reset</button>
                <button className="decrement" onClick={onDecrementBtn}>Decrement</button>
            </div>
        </div>
    )
}
export default Counter;