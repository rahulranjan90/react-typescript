import {useState} from 'react'

const MyForm = () => {
    const [value, setValue]=useState<string>("");//this will accept string
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
            setValue(e.target.value);
    }
    const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
             //setValue(e.target.value);
    }
  return (
    <div>
        <form onSubmit={handleSubmit

        }>
            <input type="text" onChange={handleChange}/>
        
        <button>Click Me</button>
        </form>
        
    </div>
  )
}

export default MyForm