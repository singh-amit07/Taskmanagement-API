import { useState } from "react";
import api from "./services/api";

function Login() {

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const login =
        async () => {

            try {

                const res =
                    await api.post(
                        "/auth/login",
                        {
                            email,
                            password
                        }
                    );

                localStorage.setItem(
                    "token",
                    res.data.token
                );

                alert(
                    "Login Success"
                );

                window.location.reload();

            }

            catch {

                alert(
                    "Invalid Login"
                );

            }

        };

    return (

        <div>

            <h1>
                Login
            </h1>

            <input
                value={email}
                placeholder="Email"
                onChange={
                    (e) =>
                        setEmail(
                            e.target.value
                        )
                }
            />

            <br /><br />

            <input
                value={password}
                type="password"
                placeholder="Password"
                onChange={
                    (e) =>
                        setPassword(
                            e.target.value
                        )
                }
            />

            <br /><br />

            <button
                onClick={login}
            >

                Login

            </button>

        </div>

    );

}

export default Login;