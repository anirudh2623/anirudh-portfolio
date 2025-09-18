import { useState } from 'react'
import vg from '../assets/vg.png'
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase';

const Contact = () => {
  const [inputs, setInputs] = useState({ name: "", email: "", message: "" });

  const changeHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const [disableBtn, setdisableBtn] = useState(false)

  const submitHandler = async (e) => {
    e.preventDefault();
    setdisableBtn(true);

    try {
      await addDoc(collection(db, "contacts"), {
        name: inputs.name,
        email: inputs.email,
        message: inputs.message,
        createdAt: serverTimestamp()
      });

      toast.success("Message Sent");

      setInputs({ name: "", email: "", message: "" })
      setdisableBtn(false);

    } catch (error) {
      toast.error("Error")
      console.log(error);
      setdisableBtn(false);
    }
  };

  const animations = {
    form: {
      initial: {
        x: '-100%',
        opacity: 0,
      },
      whileInView: {
        x: '0',
        opacity: 1
      }
    },

    button: {
      initial: {
        y: '-100%',
        opacity: 0,
      },
      whileInView: {
        y: '0',
        opacity: 1
      },
      transition: {
        delay: 0.3,
      }
    }
  }

  return (
    <div id="contact">
      <section>
        <motion.form onSubmit={submitHandler} {...animations.form}>
          <h2>Contact Me</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={inputs.name}
            onChange={changeHandler}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={inputs.email}
            onChange={changeHandler}
            required
          />

          <input
            name="message"
            placeholder="Your Message"
            value={inputs.message}
            onChange={changeHandler}
            required
          />

          <motion.button type="submit" {...animations.button}
            disabled = {disableBtn}
          >Send Message</motion.button>
        </motion.form>
      </section>
      <aside>
        <img src={vg} alt="Graphics" />
      </aside>
    </div>
  );
};

export default Contact;
