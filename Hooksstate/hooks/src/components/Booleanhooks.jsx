import { useState } from "react";

function Bool(){
const[showpass,setpass]=useState(false);
return(
  <>
<input type={showpass?"text":"password"} />

<button onClick={()=>setpass (!showpass)}>
  PasswordShow / hide
</button>
</>
)
}

export default Bool;




// const [showPassword, setShowPassword] = useState(false);
// return(
//     <>
// <input type={showPassword ? "text" : "password"} />

// <button onClick={() => setShowPassword(!showPassword)}>
//   Show / Hide
// </button>