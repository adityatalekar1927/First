import logo from './logo.svg';
import './App.css';
import Students from './welcome/Students';
import Button from './welcome/Button';
function App() {
function handleClick() {
            alert("Button Clicked!")
         }
   function showName(){
      alert("It's Hover")
   }
   function openBox(){
      alert("Up key")
   }
   function openText(){
      alert("")
   }
 
    return (
      <>
          <Students name="Atharva" age="19" />
          <Students name="Aditya" age="19" />
          <Button date="17/02/2026"/>
             <button onClick={handleClick}>Click me</button>
             <button onMouseOver={showName}>Hover Me</button>
             <button onKeyUp={openBox}>UP KEYS</button>
             <button onError={openText}>Error</button>
       </>
   )
}

export default App;
