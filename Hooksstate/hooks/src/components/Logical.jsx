import React, { useState } from "react";

function NumberCheck() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const checkNumber = () => {
    if (number === "") {
      setResult("Please enter a number");
      return;
    }

    let num = parseInt(number);

    if (num > 0) {
      setResult("Positive Number");
    } else if (num < 0) {
      setResult("Negative Number");
    } else {
      setResult("Zero");
    }

    // Odd Even Check
    if (num % 2 === 0) {
      setResult((prev) => prev + " and Even");
    } else {
      setResult((prev) => prev + " and Odd");
    }
  };

  return (
    <div>
      <h2>Number Checker</h2>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter number"
      />

      <br />
      <br />

      <button onClick={checkNumber}>Check</button>

      <h3>{result}</h3>
      <Check/>
    </div>

  );
}

function Check(){
    const[Number,setNumber]=useState("")
    const[Result,SetResult]=useState("")
 
    const checkNumber=()=>{
        if (Number==="")
            SetResult=("please enter the number")
        return;
    }
  
    let numbe=parseInt(Number);

    if


}












export default NumberCheck;
