import Keypad from "./App";
import { useState } from "react";
import "./App.css"
function Calculator()
{
    let[value,setvalue]=useState("");
    function handleClick(e)
    {
      setvalue(value+e)
    }
    function handleEqual()
    {
        let result=eval(value);
        setvalue(result)
    }
    function handleClear()
    {
        setvalue("")
    }
    return(
        <div>
            <input type="text" value={value}/>
            <Keypad handleClick={handleClick}
            handleEqual={handleEqual}
            handleClear={handleClear}/>
        </div>
    )
}
export default Calculator;