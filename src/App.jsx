import { useEffect, useState } from "react";
import Header from "./comp/1-Header/Header"
import Hero from "./comp/2-Hero/Hero"
import Main from "./comp/3-Main/Main"
import Contact from "./comp/4-Contact/Contact"
import Footer from "./comp/5-Footer/Footer"
function App() {
    const[toup, settoup] = useState(false);
    useEffect(() =>{
      window.addEventListener("scroll",()=>{
        if(window.scrollY >1){
          settoup(true);
        }else{
          settoup(false);
        }
      });

    },[]);


  return (
    <>
      <div id="app" className="container_per">
        <Header />
        <div className="ligne"></div>
        <Hero />
        <div className="ligne"></div>
        <Main />
        <div className="ligne"></div>
        <Contact />
        <div className="ligne"></div>
        <Footer />
          {toup && (
          <a href="#app">
          <button className="scrollToTop"><i class="fa-solid fa-arrow-up"></i></button>
          </a>
          )}
      </div>

    </>
  )
}

export default App
