import React, { useState } from "react";

function ColorChange() {

  const [color, setColor] = useState("black");

  const changeColor = () => {
    setColor(color=="green"?"blue":"green");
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



export default ColorChange;