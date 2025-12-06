
function NavBar() {
    return (
    <>
   <nav className="navbar navbar-expand-md bg-dark navbar-dark ">
        <div className="container p-2">
            <div className="col-2">
                <a href="#" className="
                    navbar-brand nav-link fs-4 text-light 
                    link-link-underline-opacity-0
                    "
                >
                    Todo
                </a>
            </div>
            <button 
                className="navbar-toggler" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#collapsedNavBar" 
                aria-expanded="false" 
                aria-controls="collapsedNavBar"
            >
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="collapsedNavBar">
                <ul className="navbar-nav mr-auto ">

                    <li className="nav-item">
                        <a className="nav-link" href="#">Task List</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#">Search</a>
                    </li>
                </ul>
            </div>

        </div>
    </nav>
    </>
  )
}

export default NavBar
