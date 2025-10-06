import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './component/Home';
import About from './component/About';
import Contact from './component/Contact';
import './component/App.css';



function App() {
  return (
    <>
        <BrowserRouter>
      <nav className='list1'>
        <Link to="/" className='setmar'>Home</Link>   
        <Link to="/about" className='setmar'>ABOUT</Link>   
        <Link to="/contact" className='setmar'>Contact</Link>   
        

      </nav>

      <Routes>
        <Route path="/" element={<Home />} />   
        <Route path="/about" element={<About />} />   
        <Route path="/contact" element={<Contact />} />   

      </Routes>
    </BrowserRouter>

    </>
  );
}

export default App;
