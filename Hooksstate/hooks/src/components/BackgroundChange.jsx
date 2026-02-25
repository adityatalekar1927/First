import React, { useState } from "react";

function BgColorChange() {
  const [color, setColor] = useState("Green");

  return (
    <div style={{ backgroundColor: color, height: "100vh",width:"100%" }}>

      <button onClick={() => setColor(color=="black"?"orange":"black")}>Change Color</button>
      <button onClick={() => setColor("red")}>Red</button>
      <button onClick={() => setColor("green")}>Green</button>
      <button onClick={() => setColor("yellow")}>Yellow</button> 
     
    </div>
  );
}

export default BgColorChange;
