// import React from 'react'
// import { motion } from 'framer-motion';
// import {AiFillDatabase, AiFillIeCircle, AiFillWindows} from 'react-icons/ai'

// const Services = () => {

//   const animation = {

//     whileInView : {
//       x : 0, 
//       y : 0,
//       opacity: 1
//     },

//     one : {
//       opacity : 0,
//       x : '-100%'
//     },

//     twoAndThree : {
//       opacity : 0,
//       y : '-100%'
//     },

//     four : {
//       opacity : 0,
//       x : '+100%'
//     },
//   }

//   return (
//     <div id='services'>
//       <h2>Services</h2>
//       <section>
//         <motion.div className='serviceBox1' 
//           whileInView={animation.whileInView}
//           initial= {animation.one}
//           >
//             <h3>1+</h3>
//             <p>Years Experience</p>
//         </motion.div>

//         <motion.div className='serviceBox2' 
//           whileInView={animation.whileInView}
//           initial= {animation.twoAndThree}>
//             <AiFillIeCircle/>
//             <span>Web Development</span>
//         </motion.div>

//         <motion.div className='serviceBox3' 
//           whileInView={animation.whileInView}
//           initial= {animation.twoAndThree}
//           transition={{delay: 0.1,}}>
//             <AiFillDatabase/>
//             <span>Data Structures and Algorithms</span>
//         </motion.div>

//         <motion.div className='serviceBox4' 
//           whileInView={animation.whileInView}
//           initial= {animation.four}>
//             <AiFillWindows/>
//             <span>MERN STACK</span>
//         </motion.div>
//       </section>
//     </div>
//   )
// }

// export default Services

import React from 'react'
import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaTools, FaLock, FaProjectDiagram } from 'react-icons/fa'

const Services = () => {

  const animation = {
    whileInView : { x: 0, y: 0, opacity: 1 },
    left : { opacity: 0, x: '-100%' },
    right : { opacity: 0, x: '100%' },
    top : { opacity: 0, y: '-100%' },
  }

  return (
    <div id='services'>
      <h2>Skills & Qualifications</h2>
      <section>
        <motion.div className='serviceBox'
          whileInView={animation.whileInView}
          initial={animation.left}>
            <FaCode/>
            <h3>Programming Languages</h3>
            <p>C++, Python, JavaScript</p>
        </motion.div>

        <motion.div className='serviceBox'
          whileInView={animation.whileInView}
          initial={animation.top}
          transition={{delay: 0.1}}>
            <FaProjectDiagram/>
            <h3>Web Development</h3>
            <p>HTML, CSS, React.js, Node.js, Express, MongoDB, React-Redux, RESTful APIs</p>
        </motion.div>

        <motion.div className='serviceBox'
          whileInView={animation.whileInView}
          initial={animation.right}>
            <FaTools/>
            <h3>Data Science Tools</h3>
            <p>Tableau, Power BI, Gretl</p>
        </motion.div>

        <motion.div className='serviceBox'
          whileInView={animation.whileInView}
          initial={animation.left}
          transition={{delay: 0.1}}>
            <FaLock/>
            <h3>Security</h3>
            <p>JWT Authentication</p>
        </motion.div>

        <motion.div className='serviceBox'
          whileInView={animation.whileInView}
          initial={animation.right}>
            <FaDatabase/>
            <h3>Database</h3>
            <p>MySQL, MongoDB</p>
        </motion.div>

        <motion.div className='serviceBox'
          whileInView={animation.whileInView}
          initial={animation.top}
          transition={{delay: 0.2}}>
            <FaTools/>
            <h3>Version Control</h3>
            <p>Git, GitHub</p>
        </motion.div>
      </section>
    </div>
  )
}

export default Services
