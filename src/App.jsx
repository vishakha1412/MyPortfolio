 import AOS from 'aos';
import 'aos/dist/aos.css'; 
import { Outlet } from 'react-router';
import  Header  from './components/Header/Header';
import { About } from './components/About/About';
import { Footer } from './components/Footer/Footer';
AOS.init();

function App() {
 

  return (
     <>
    <div> <Header/></div>
    
      <main><Outlet/></main>
     
    <Footer/>
     </>
  )
}

export default App
