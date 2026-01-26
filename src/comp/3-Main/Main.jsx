import './Main.css';
import { useState } from "react";
import img1 from "../../images/1.jpg";
import img2 from "../../images/2.jpg";
import img3 from "../../images/3.jpg";
import img4 from "../../images/4.jpg";
import img5 from "../../images/5.jpg";
import img6 from "../../images/6.jpg";
import { AnimatePresence, motion } from 'framer-motion';

export default function Main() {
  const myProjects = [
    { projectTitle: "HTML/CSS", category: ["html/css"], imgPath: img1 },
    { projectTitle: "Javascript", category: ["javascript"], imgPath: img2 },
    { projectTitle: "Php", category: ["php", "react"], imgPath: img3 },
    { projectTitle: "React", category: ["react"], imgPath: img4 },
    { projectTitle: "Laravel", category: ["Laravel"], imgPath: img5 },
    { projectTitle: "Bootstrap", category: ["Bootstrap"], imgPath: img6 },
  ];

  const [isActive, setIsActive] = useState("all");
  const [filteredArray, setFilteredArray] = useState(myProjects);

  const filterProjects = (category) => {
    setIsActive(category);
    if (category === "all") {
      setFilteredArray(myProjects);
    } else {
      const newArray = myProjects.filter(project => project.category.includes(category));
      setFilteredArray(newArray);
    }
  };

  return (
    <main className='flex'>
      {/* الأزرار */}
      <section className='section1'>
        {["all","html/css","javascript","php","react","Laravel","Bootstrap"].map((cat) => (
          <div key={cat}>
            <button
              onClick={() => filterProjects(cat)}
              className={isActive === cat ? "active_button" : null}
            >
              {cat.toUpperCase().replace("/", "/")}
            </button>
          </div>
        ))}
      </section>

      {/* المشاريع */}
      <section className='section2'>
        <AnimatePresence>
          {filteredArray.map((item) => (
            <motion.article
              key={item.projectTitle}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              <div>
                <img src={item.imgPath} alt={item.projectTitle} />
              </div>
              <div className='img_info'>
                <div>
                  <h1 className='titre'>{item.projectTitle}</h1>
                  <p className='description'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Qui eius nemo architecto minima dicta?
                  </p>
                </div>

                <div className='flex icons'>
                  <div className='flex'>
                    <div><i className="fa-solid fa-link"></i></div>
                    <div><i className="fa-solid fa-link"></i></div>
                  </div>

                  <div className='more'>
                    <a href="#">more</a>
                    <span><i className="fa-solid fa-arrow-right"></i></span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </section>
    </main>
  );
}
