
function TaskForm(){
    const formBoxStyle = {
        // backgroundColor: "white", 
        // borderRadius: "50px", 
        // boxShadow:"-8px 8px 16px rgba(0, 0, 0, 0.32)"
    }
    return (
        <div className="d-flex align-items-center top-0 min-vh-100 min-vw-100 bg-dark bg-opacity-25 position-fixed" id="task-form" >
            <div className="container-md  align-items-center px-5 pt-3 pb-4 shadow-lg bg-light rounded-5" style={formBoxStyle} >
                <button className="row btn btn-danger btn-close d-block bg-danger rounded-5 opacity-100 p-2 ms-auto" onClick={
                    (e)=> {
                        e.currentTarget.closest("#task-form").style.visibility = "hidden"
                    }
                }></button>
                <div className="row text-center">
                    <h2 className="fw-bold">Create new task</h2>
                </div>
                <form>
                    <div className="form-group">
                            <label htmlFor="task-title fs-5"><h4>Task title</h4></label>
                            <input type="email" className="form-control" id="task-title"/>
                    </div>
                </form>
            </div>

        </div>

    )
}

export default TaskForm