import React from "react"
import 'bootstrap/dist/css/bootstrap.min.css';

function Login() {

function onSubmitForm(event) {
    event.preventDefault();
}

    return (
        <div className="d-flex justify-content-center align-items-center bg-secondary vh-100">
            <div className="p-3 bg-white">
                <form className="p-4" onSubmit={onSubmitForm}>
                    <div className="mb-3">
                        <label htmlFor="username">Username</label>
                        <input type="text" className="form-control" placeholder="Enter Username"/>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email">Email</label>
                        <input type="text" className="form-control" placeholder="Enter Email"/>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password">Password</label>
                        <input type="password" className="form-control" placeholder="Enter Password"/>
                    </div>
                    <button className="btn btn-success">Login</button>
                    </form>
            </div>
        </div>
    )
}

export default Login