import { useState, useEffect } from "react"
import { Outlet, Navigate, useNavigate } from "react-router"
import Header from "./Layout/Header"
import Footer from "./Layout/Footer"

const AuthComponent = () => {
    const navigate = useNavigate()
    const [isLogin, setIsLogin] = useState(localStorage.getItem('islogin'))

    if (!isLogin) {
        return <Navigate to="/login" replace />
    }

    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    )
}

export default AuthComponent