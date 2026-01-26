import './header.css'
import { useEffect, useState } from 'react';
export default function Header() {
  const [modele, setModele] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("currentMode") || "dark";
  });
  useEffect(() => {
    if(theme === "dark"){
      document.body.classList.remove("light");
      document.body.classList.add("dark");
    }else{
      document.body.classList.remove("dark");
      document.body.classList.add("light");
    }
  }, [theme]);

  return (
    <header className='flex '>
      <button onClick={()=>setModele(true)}>
        <span><i class="fa-solid fa-house"></i></span>
        </button>
      <nav >
        <ul className='flex'>
          <li>
            <a href="">about</a>
          </li>
          <li>
            <a href="">articels</a>
          </li>
          <li>
            <a href="">projects</a>
          </li>
          <li>
            <a href="">speaking</a>
          </li>
          <li>
            <a href="">contact us</a>
          </li>
        </ul>
      </nav>

      <button onClick={()=>{
        localStorage.setItem("currentMode",theme === "dark" ? "light" : "dark");
        setTheme(localStorage.getItem("currentMode"));
      }}>
        {theme == "dark"?(<span><i className="fa-regular fa-sun"></i></span>):(<span><i className="fa-regular fa-moon"></i></span>)}
        
      </button>
      {modele && (
        <div className='pose '>
          <ul >
            <li>
              <button onClick={() => setModele(false)}>
                <span><i class="fa-solid fa-x"></i></span>
              </button>
            </li>
            <li>
              <a href="">about</a>
            </li>
            <li>
              <a href="">articels</a>
            </li>
            <li>
              <a href="">projects</a>
            </li>
            <li>
              <a href="">speaking</a>
            </li>
            <li>
              <a href="">contact us</a>
            </li>
          </ul>
        </div>

      )}
    </header>
  )
}
