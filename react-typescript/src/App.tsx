
import './App.css'
import MyButton from './Components/MyButton'
import MyForm from './Components/MyForm'


function App() {
 

  return (
    <>
    <div>
    <h3>Hello Type script with react js</h3>
    <MyButton title="My Button" 
    onClick={()=>alert("helo")}
    isValid={true}
    />
    <MyButton title="second button"/>
    <MyForm />
    </div>
     
   
     
   
    </>
  )
}

export default App
