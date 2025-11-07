import { Navigate, Route, Routes } from "react-router-dom"
import { NavBar } from "./components/NavBar"
import { ContactScreen } from "./routes/contactScreen"
import { HomeScreen } from "./routes/HomeScreen"
import { LoginScreen } from "./routes/loginScreen"
import { UsuarioProvider } from "./context/usuarioProvider"

export const App = () => {
    return (
        <UsuarioProvider>
            <NavBar />
            <hr />
            <Routes>
                <Route path="/" element={<HomeScreen />} />
                <Route path="login" element={<LoginScreen />} />
                <Route path="contact" element={<ContactScreen />} />
                <Route path="/*" element={<Navigate to="/" />} />
            </Routes>
        </UsuarioProvider>
    )
}