import React, { useRef } from 'react'
import { animate, motion } from 'framer-motion';
import TypeWriter from 'typewriter-effect';
import { BsArrowUpRight, BsChevronDown } from 'react-icons/bs';
import me from '../assets/logo.png';

const Home = ({ratio}) => {

  const quesCount = useRef(null);

  const animationQuesCount = (key) => {
    animate(0, 200, {
      duration: 1,
      onUpdate: (v) => (
        quesCount.current.textContent = v.toFixed()
      ),
    })
  }

  const projectCount = useRef(0);

  const animationProjectCount = () => {
    animate(0, 10, {
      duration: 1,
      onUpdate: (v) => projectCount.current.textContent = v.toFixed(),
    })
  }



  const animations = {
    h1: {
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
      }
    }
  }

  return (
    <div id='home'>
      <section>
        <div>
          <motion.h1 {...animations.h1}>
            Hi, I am <br /> Anirudh
          </motion.h1>

          <TypeWriter options={{
            strings: ["A Developer", "A Learner", "A Tech Enthusiast"],
            autoStart: true,
            loop: true,
            wrapperClassName: "typewriterpara",
            cursor: '',
          }} />

          <div>
            <a href="mailto:anirudh2623@gmail.com">Hire me</a>
            <a href="#work">Projects <BsArrowUpRight /></a>
          </div>

          <article>
            <p>
              +{
                ratio < 2.5 && (
                  <motion.span whileInView={animationQuesCount} ref={quesCount}></motion.span>
                )
              }
            </p>
            <span>Coding Questions</span>
          </article> 

          <aside>
            <article>
              <p>
                +{ratio < 2.5 && (<motion.span whileInView={animationProjectCount} ref={projectCount} ></motion.span>
                )
              }
              </p>
              <span>Projects Done</span>
            </article>

            <article data-special>
              <p>Contact</p>
              <span>anirudh2623@gmail.com</span>
            </article>
          </aside>

        </div>
      </section>

      <section>
        <a
          href="https://www.linkedin.com/in/anirudh-3076ab231/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={me} alt="Anirudh" />
        </a>
      </section>

      <a href="#work"><BsChevronDown /></a>
    </div>
  )
}

export default Home
 