import { Routes, Route } from 'react-router-dom'


import './App.css'
import SignIn from './sign/signIn'
import SignUp from './sign/signUp'

function App() {

  return (
    <>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </>
  )
}

export default App
