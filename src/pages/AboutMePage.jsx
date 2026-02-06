import React from 'react'
import '../styles/AboutMePage.css'

export default function AboutMePage() {
  return (
    <div className="about-me-page">

      <div className="first-constainer">
        <div>
          <img src="/src/assets/about-me-page/Lazo.png" alt="Fiona Lazo" id="profile-pic"/>
        </div>
        <div className="first-text-container">
          <h2 id="am-title">About Me</h2>
          <h1 id="am-name">FIONA LAZO</h1>
        </div>
      </div>

      <div className="second-container">
        <div className="sc-first-pic">
          <img src="/src/assets/about-me-page/2_1.jpg" alt="Picture with friends" id="friends-pic"/>
        </div>
        <div className="sc-second-pic">
          <img src="/src/assets/about-me-page/2_2.jpg" alt="Fiona tinkering" id="fixing-pic"/>
        </div>
        <div className="second-text-container">
          <p>I am a Computer Engineering student at De La Salle University with a passion for creating, building, and solving problems through technology.</p>
        </div>
      </div>

      <div className="third-container">
        <img src="/src/assets/about-me-page/3_1.png" alt="Faint and Fall Detection system" id="ff-pic"/>
        <img src="/src/assets/about-me-page/3_2.png" alt="Master Siomai POS System" id="ms-pic"/>
        <img src="/src/assets/about-me-page/3_3.png" alt="Line-following Robot" id="lf-pic"/>
        <p className="third-text">Throughout my academic journey, I’ve gained hands-on experience in programming, electronics, and system design, developing projects such as a web-based inventory system, an autonomous line follower robot, and an IoT-powered health monitoring device. I enjoy turning ideas into functional solutions, whether through hardware, software, or a mix of both.</p>
      </div>

      <div className="fourth-container">
          <div className="fourth-pics">
            <div>
              <img src="/src/assets/about-me-page/4_1.png" alt="Byte Event" id="be-pic"/>
            </div>
            <div>
              <img src="/src/assets/about-me-page/4_2.png" alt="Onsite volunteer" id="ov-pic"/>
            </div>
            <div>
              <img src="/src/assets/about-me-page/4_3.png" alt="Communicty engagement" id="ce-pic"/>
            </div>
          </div>
          <p className="fourth-text">Beyond the classroom, I’ve grown through leadership roles, volunteer work, and freelance design, where I learned to communicate clearly, manage events, handle technical setups, and collaborate with diverse teams.</p>
      </div>

      <div className="fifth-container">
        <h3 id="am-contact-title">WANT TO KNOW MORE?</h3>
        <div>
          <p>EMAIL
            <a href="lazofionaw@gmail.com" target="_blank" rel="noopener noreferrer" id="email">lazofionaw@gmail.com</a>
          </p>
          <p>LINKEDIN
            <a href="https://www.linkedin.com/in/fiona-lazo/" target="_blank" rel="noopener noreferrer" id="linkedin">linkedin.com/in/fiona-lazo</a>
          </p>
          <p>GITHUB
            <a href="https://github.com/feliswie" target="_blank" rel="noopener noreferrer" id="github">github.com/feliswie</a>
          </p>
          <div id="cv-container">
          <a href="https://drive.google.com/file/d/1Q9NjEaQ0kHCUafDDJ0zTYMS0ldPL0JoE/view" targer="_blank" rel="noopener noreferrer" id="cv">CV 2026 Link</a>
          </div>
        </div>
      </div>

    </div>
  );
}
