import { useState } from "react";

function Change(){
    const [color,setcolor]=useState("")

   return(
   <>
    <div style={{backgroundColor :color , height:"100vh"}}>
        <button onClick={()=>setcolor(color=="pink"?"blue":"pink")}>Click to Change Color</button>
        
    </div>  

    <ColorChange/>
    </>
   )
}



function ColorChange() {

  const [color, setColor] = useState("red");

  const changeColor = () => {
    if (color === "red") {
      setColor("blue");
    } else {
      setColor("red");
    }
  };

  return (
    <div>
      <h1 style={{ color: color }}>Hello Aditya</h1>

      <button onClick={changeColor}>
        Change Color
      </button>
    </div>
  );
}


export default Change;