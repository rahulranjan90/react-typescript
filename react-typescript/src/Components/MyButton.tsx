import {useState} from 'react';

interface MyButtonProps{
    title:string;
    isValid?:boolean;
    onClick?:()=>void;//if in second button this props will not be passed this is optional ineface
}

interface Book{
    name:string;
    price?:number;
}

//React.fc tells its jua a functional componnet
const MyButton:React.FC<MyButtonProps> = ({title, onClick, isValid}) => {
    //const { title, onClick, isValid} =props; //destructure
  //const[value,setValue]=useState<number>(1);
  //here default 1 defines ts that value is integer <number> is generaic type
 const[value, setValue]=useState<Book>({
    name:"JAVA",
    price:100,

 });
    return (
    <div>
        <h3>Name :{value.name} (RS.{value.price})</h3>
        <button onClick={()=>setValue({name:"new book",price:350})} 
        disabled={isValid}
        >{title}</button>
    </div>
  )
}

export default MyButton
