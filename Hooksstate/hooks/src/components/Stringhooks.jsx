import { useState } from "react";
import '../Styles/Style.css'

function Example() {
  const [name, setName] = useState("Aditya");
  return (
<>
<h1>{name}</h1>
<button onClick={() => setName( "Atharva")}>
        Change Name
</button>
{/* <button onClick={() => setName("Aditya")}>
        Change Name
</button> */}

< NameChange />
<NameC />
</>
  )
};
export default Example;


function NameChange(){
    const [name1,setName1]=useState("Aditya ")

    const Change=()=>{
      setName1(name1+ "Avidas")
    }
 
    const Sirname=()=>{
        setName1(name1+" Talekar")
    }
   
   return(
<>
    <h1>{name1}</h1>
   <button onClick={Change}>fathername</button>
   <button onClick={Sirname}>sirname</button>
  
   </>
   )
}



function NameC(){
  const[Change1,SetName1]=useState("")
  
  const First=()=>{
      SetName1('Atharva')
  }
  
  const Second=()=>{
    SetName1(Change1 +" sarthak")
  }

 const Third=()=>{
  SetName1(Change1 +" Aditya")
 }


  return(
    <div>
  <h1>{Change1}</h1>
    <button onClick={First}>Change1</button>
     <button onClick={Second}>Change2</button>
      <button onClick={Third}>Change3 </button>



</div>
  )

}