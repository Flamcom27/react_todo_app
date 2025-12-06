

function Task({text, taskId}){
    return (
        <>
        <div className="container-fluid  my-3">
            <div className="row justify-content-between">
                <div className="col align-content-center  justify-content-center text-center">
                    <input type="checkbox" className="form-check-input d-inline-block shadow-none border-none p-3"/>
                </div>
                <div className="col-md-9 col-8 bg-light rounded-3">
                    <h3>{text}</h3>
                </div>
                <div className="col text-center  justify-content-center align-content-center">
                    <button className="btn btn-danger rounded-3" data-task-id={taskId}>
                        D
                    </button>
                </div>
            </div>
        </div>
        </>
    )
}

export default Task