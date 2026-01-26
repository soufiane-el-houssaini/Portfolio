import './hero.css'
import Lottie from "lottie-react";
import profileImg from "../../images/profile-modified.png";
import developper from'../../../public/animation/developper.json';
import { motion } from "framer-motion";


export default function Hero() {
  return (
    <section className="hero flex">
      <article className='art1'>
        <div className="profile">
          <motion.img
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 7, stiffness: 100 }}
          src={profileImg} alt="profile" className="border" />
          <span><i className="fa-solid fa-certificate"></i></span>
        </div>
        <div>
          <motion.h1
          initial={{opacity:0}}
          animate={{opacity:1}}
          transition={{duration:2}}
          className='titre'>Devlopper Full-Stack.</motion.h1>
          <p className='description'>Étudiant Full Stack passionné par le développement web, maîtrisant Frontend et Backend, à la recherche d’une première expérience professionnelle.</p>
          <div className='link flex'>
            <div className='icon'><i className="fa-brands fa-github"></i></div>            <div className='icon'><i className="fa-brands fa-linkedin"></i></div>
            <div className='icon'><i className="fa-brands fa-twitter"></i></div>
            <div className='icon'><i className="fa-brands fa-instagram"></i></div>
          </div>
        </div>
      </article>
      <article>
        <div className='animation'><Lottie style={{fontSize:"400px"}} animationData={developper} />
        </div>
        </article>
    </section>
  )
}
