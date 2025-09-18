import React from 'react'
import { AiFillGithub, AiFillInstagram, AiFillLinkedin, AiOutlineArrowUp } from 'react-icons/ai'

const Footer = () => {
  return (
    <footer>
        <div>
            <img src="https://avatars.githubusercontent.com/u/145787684?s=400&u=61e73c57ec8be5918689235e10dc200f2c1f7ba9&v=4" alt="img" />
            <h2>Anirudh</h2>
            <p>CSE Graduate 2025</p>
            <p>Chandigarh University</p>
        </div>

        <aside>
            <h2>Social Media</h2>
            <article>
                <a href="https://github.com/anirudh2623" target='blank'><AiFillGithub/></a>
                <a href="https://www.linkedin.com/in/anirudh-3076ab231/" target='blank'><AiFillLinkedin/></a>
                <a href="https://www.instagram.com/aniirudh?igsh=MThsNWI0eXV5bGdrOA==" target='blank'><AiFillInstagram/></a>
            </article>
        </aside>
        <a href="#home"><AiOutlineArrowUp/></a>
    </footer>
  )
}

export default Footer
 