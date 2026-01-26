import './Contact.css';
import { useForm, ValidationError } from '@formspree/react';
import Lottie from "lottie-react";
import done from '../../../public/animation/success.json';
import contact from '../../../public/animation/contact.json';

export default function Contact() {
  const [state, handleSubmit] = useForm("mbdooavw");

  return (
    <section className='contact'>
      <div>
        <h1><span><i class="fa-solid fa-envelope"></i></span> Contact</h1>
        <p>Je suis toujours ouvert aux nouvelles opportunités, collaborations et projets passionnants. N'hésitez pas à me contacter pour toute question, suggestion ou simplement pour discuter de développement web et de technologie. Votre message sera lu avec attention et je vous répondrai dans les plus brefs délais.</p>
      </div>
      <div className='flex' >
        <div className="form">
          <form onSubmit={handleSubmit}>

            <div>
              <label htmlFor="email">Your Email</label>
              <input
                autoCapitalize='off'
                required
                type="email"
                name="email"
                id="email"
              />
              <ValidationError 
                prefix="Email" 
                field="email"
                errors={state.errors}
              />
            </div>
            <div>
              <label htmlFor="message">Your Message</label>
              <textarea
                required
                name="message"
                id="message"
              ></textarea>
              <ValidationError 
                field="message"
                errors={state.errors}
                prefix="Message" 
              />
            </div>

            <button type="submit" disabled={state.submitting}>
              {state.submitting ? "Submitting":"Submit"
              }
          </button>

            {  state.succeeded && (
               <p style={{fontSize:"17px",marginTop:"20px",display:"flex"}}><Lottie loop={false} style={{height:"24px"}} animationData={done} />
               Thanks for joining!
            </p>
          )}

       </form>
       </div>

        <div className='animation'><Lottie style={{height:"400px"}} animationData={contact} />
        </div>
      </div>
    </section>
  )
}
