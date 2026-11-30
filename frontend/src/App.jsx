import { BrowserRouter, Routes, Route } from "react-router"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Auth from './pages/Auth'
import LoginCard from './components/LoginCard'
import SignupCard from './components/SignupCard'
import BandPage from './pages/BandPage'
import UserPage from './pages/UserPage'
import Dashboard from "./pages/Dashboard"
import BandDashboard from './pages/BandDashboard'

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={ <Home /> } />
                <Route element={ <Auth /> } >
                    <Route path="login" element={ <LoginCard /> } />
                    <Route path="signup" element={ <SignupCard /> } /> 
                </Route>
                <Route path="/band/:bid" element={ <BandPage /> } />
                <Route path="/user/:uid" element={ <UserPage /> } />
                <Route path="/dashboard" element={ <Dashboard /> } />
                <Route path="/banddashboard" element={ <BandDashboard /> } />
            </Routes>
        </BrowserRouter>
    )
}

export default App