import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login"
import Signup from "./pages/SignUp"
import axios from "axios";
import Music from "./pages/Music";
import UploadMusic from "./pages/UploadMusic";


const App = () => {
  return (
 <>
 
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} /> 
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/music" element={<Music/>} />
        <Route path="/uploadmusic" element={<UploadMusic/>} />
        <Route path="/" element={<Login />} /> 

      </Routes>
    </BrowserRouter>
 
 </>
  )
}

export default App