import { useState } from "react"

import Task from "./Task";


function TaskList(){
    let [tasks, setTasks] = useState(["aboba1", "aboba2", "aboba3"]);

    return (
        <>
        <div className="text-center m-md-3">
            <ul className="list-group rounded-0 d-inline-flex col-md-9 col-12" onClick={
                (event)=>{
                    const target = event.target
                    if (target.tagName === "BUTTON"){
                        const taskIdToDelete = Number(target.getAttribute("data-task-id"))
                        setTasks(tasks.filter((_, taskId) => taskId!==taskIdToDelete))
                    } else if (target.tagName === "INPUT"){
                        const taskTitle = target.closest(".row").querySelector("h3")
                        taskTitle.style.textDecoration = target.checked? "line-through": "none"
                        taskTitle.style.textDecorationThickness = "3px"
                    }
            }}>
                {tasks.map((task, index) => (
                    <li key={index} id={index} className={
                        `list-group-item border-top-0 border-end-0 border-start-0 d-inline-block
                        ${index+1===tasks.length ? "border-bottom-0" : ""}`
                    }>
                        <Task text={task}  taskId={index}/>
                        {/* onDelete={ ()=>setTasks(tasks.filter((_, id) => index!==id)) */}
                    </li>
                    ))}
            </ul>
        </div>
            

        </>
    )
}

export default TaskList