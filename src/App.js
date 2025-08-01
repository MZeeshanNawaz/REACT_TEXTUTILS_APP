import './profile.jpg'
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import About from './components/About';
import Alert from './components/Alert';
import './App.css';
import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  };
  const removeClasses=()=>
  {
    document.body.classList.remove('bg-light');
    document.body.classList.remove('bg-dark');
    document.body.classList.remove('bg-success');
    document.body.classList.remove('bg-warning');
    document.body.classList.remove('bg-danger');
    document.body.classList.remove('bg-primary');
  }
  const changeColor=(cls)=>
  {
    // console.log(cls);
    // console.log('hi');
    removeClasses();
    document.body.classList.add('bg-'+cls);
  }

  const toggleMode = () => {
    removeClasses();
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#032544';
      showAlert('Dark mode has been enabled', 'success');
      // document.title = "TextUtils: Dark mode";
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode has been enabled', 'success');
      // document.title = "TextUtils: Light mode";
    }
  };

  return (
    <>
      <Router>
        <Navbar title='TextUtils' AboutText='About-us' mode={mode} toggleMode={toggleMode} changeColor={changeColor}></Navbar>
        <Alert alert={alert}></Alert>
        <div className="container my-3">
          <Routes>
            <Route path="/about" element={<About mode={mode} />} />
            <Route path="/" element={<TextForm showAlert={showAlert} heading='Try TextUtils - Word Counter, Character Counter, Remove extra spaces' mode={mode} />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
