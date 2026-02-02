import './App.css'
import { useState } from "react";

import Login from './components/Login'
import Signin from './components/Signin';


function App() {
  const [view, setView] = useState('login');

  return (
    <>
      <div className='container'>
        <h1>BC School Portal</h1>
        {view === "login" && (
          <Login onGoToRegister={() => setView("register")} />
        )}

        {view === "register" && (
          <Signin onGoToLogin={() => setView("login")} />
        )}

      </div>
    </>
  )
}

export default App;
