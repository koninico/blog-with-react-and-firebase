import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import CreatePost from './components/CreatePost'
import Login from './components/Login'
import Logout from './components/Logout'
import Navbar from './components/Navbar'


function App() {
  const [isAuth, setIsAuth] = useState(localStorage.getItem("isAuth")); // 認証状態を管理するためのステート

  return (
    <Router>
      <Navbar isAuth={isAuth} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePost isAuth={isAuth} />} />
        <Route path="/login" element={<Login setIsAuth={setIsAuth} />} /> {/* LoginコンポーネントにsetIsAuthを渡す */}
        <Route path="/logout" element={<Logout setIsAuth={setIsAuth} />} /> {/* LogoutコンポーネントにsetIsAuthを渡す */}
      </Routes>
    </Router>
  );
}

export default App