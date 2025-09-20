import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './Signup'; 
import Login from './Login';   
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <BrowserRouter>
        <Routes> 
          <Route path="/register" element={<Signup />}/>       // path name used to browse the page properly(login form page)
          <Route path="/login" element={<Login />} />         //path name used to browse the page properly(login page)
        </Routes>
      </BrowserRouter>
     
      
    </div>
  );
}

export default App;
