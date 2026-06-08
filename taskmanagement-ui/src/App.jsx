import api from "./services/api";
import { useState } from "react";
import "./App.css";
import Login from "./Login";
import Task from "./Task";

function App() {

    const [showRegister,
        setShowRegister]
        =
        useState(true);

    const [name,
        setName]
        =
        useState("");

    const [email,
        setEmail]
        =
        useState("");

    const [password,
        setPassword]
        =
        useState("");

    const isLogin =
        localStorage.getItem(
            "token"
        );

    const register =
        async () => {

            try {

                await api.post(
                    "/user",
                    {
                        name,
                        email,
                        password
                    }
                );

                alert(
                    "Register Success"
                );

                setName("");
                setEmail("");
                setPassword("");

                setShowRegister(
                    false
                );

            }

            catch {

                alert(
                    "Register Error"
                );

            }

        };

    return (

        <div
            className=
            "container"
        >

            {

                !isLogin

                    ?

                    showRegister

                        ?

                        <>

                            <h1>

                                Register

                            </h1>

                            <input
                                value={name}
                                placeholder="Name"

                                onChange={
                                    e =>
                                        setName(
                                            e.target.value
                                        )
                                }
                            />

                            <br /><br />

                            <input
                                value={email}
                                placeholder="Email"

                                onChange={
                                    e =>
                                        setEmail(
                                            e.target.value
                                        )
                                }
                            />

                            <br /><br />

                            <input
                                type="password"

                                value={password}

                                placeholder="Password"

                                onChange={
                                    e =>
                                        setPassword(
                                            e.target.value
                                        )
                                }
                            />

                            <br /><br />

                            <button
                                onClick={
                                    register
                                }
                            >

                                Register

                            </button>

                            <br /><br />

                            <p>

                                Already User?

                            </p>

                            <button
                                onClick={
                                    () =>
                                        setShowRegister(
                                            false
                                        )
                                }
                            >

                                Login

                            </button>

                        </>

                        :

                        <>

                            <h1>

                                Task Manager

                            </h1>

                            <Login />

                            <br />

                            <button
                                onClick={
                                    () =>
                                        setShowRegister(
                                            true
                                        )
                                }
                            >

                                Register

                            </button>

                        </>

                    :

                    <Task />

            }

        </div>

    );

}

export default App; 