import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css'
import To from './pages/to';
import Me from './pages/me';
import Next from './pages/next';
import About from './pages/about';
import Play from './pages/play';



ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<To />}> </Route>
      <Route path="/me" element={<Me />}></Route>
      <Route path="/next" element={<Next />}></Route>
      <Route path="/about" element={<About />}></Route>
      <Route path="/play" element={<Play />}></Route>
      
    </Routes>
  </BrowserRouter>
);

