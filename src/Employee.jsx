import { useState } from "react"

export const Employee=()=>{

    const [task,setTask]=useState([
        {name:"Task1" ,status :"done"},
        {name:"Task2" ,status:"Not DOne"},
        {name:"Task3 " ,status:"done"}
    ])


    const Toggle=(index)=>{

        const newTask=[...task];
        newTask[index].status=newTask[index].status==="done"? "Not DOne" :"done";
        setTask(newTask);
    }

    return <>
    <div>
        <h1> Employee Task</h1>
        {
            task.map((task,index,)=>{
               return  <div key={index}>
                    {task.name}-{task.status}

                    <button onClick={()=>{Toggle(index)}}>Toggle</button>
                </div>
            })
        }
    </div>
    
    </>

}

