import { useEffect, useState } from "react"
import { Outlet, redirect, useNavigate } from "react-router";


const Login = () => {
    const navigate = useNavigate()
    const [isLogin, setIsLogin] = useState(false)

    useEffect(() => {
        setTimeout(() => {
            setIsLogin(true)
            localStorage.setItem('islogin', true)
            navigate("/")
        }, 600);
    }, [])


    if (isLogin) {
        return <Outlet />
    }
    return (
        <h1>Login Page</h1>
    )
}

export default Login