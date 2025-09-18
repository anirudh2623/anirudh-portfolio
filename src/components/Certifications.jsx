// import React from 'react'

// const Certifications = () => {
//   return (
//     <div id='certifications'>
//       <h2>Certifications</h2>
//       <section>
//         <CertificateCard
//             name = {'ABC'}
//             overview = {'...................'}
//         /> 

//         <CertificateCard 
//             name = {'ABC'}
//             overview = {'...................'}
//         /> 

//         <CertificateCard
//             name = {'ABC'}
//             overview = {'...................'}
//         /> 
//       </section>
//     </div>
//   )
// };

// const CertificateCard = ({name, overview})=>(
//     <article>
//         <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="User" />
//         <h4>{name}</h4>
//         <p>{overview}</p>
//     </article>
// )

// export default Certifications

// 

import React from 'react';
import { certificates } from '../assets/certificatesData';

const Certifications = () => {
  return (
    <div id="certifications">
      <h2>Certifications</h2>
      <section>
        {certificates.map((cert, idx) => (
          <CertificateCard key={idx} {...cert} />
        ))}
      </section>
    </div>
  );
};

const CertificateCard = ({ course, overview, platform, date, verifyUrl }) => (
  <article>
    <h4>{course}</h4>
    <p>{overview}</p>
    <p><strong>Platform:</strong> {platform}</p>
    <p><strong>Date:</strong> {date}</p>
    <a 
      href={verifyUrl} 
      target="_blank"  
      rel="noopener noreferrer"
      className="verifyBtn" 
    >
      Verify
    </a>
  </article>
);

export default Certifications;
