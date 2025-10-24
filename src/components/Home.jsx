import React from 'react';
import '../styles/Home.css';

const Home = () => {
  return (
    <section className="featured-box" id="home">
      <div className="featured-text">
        <div className="featured-text-card">
          <span>Sonali Sahoo</span>
        </div>
        <div className="featured-name">
          <p>I'm <br/><span className="typedText">Java full Stack Developer</span><span className="typed-cursor typed-cursor--blink">|</span></p>
        </div>
        <div className="featured-text-info">
          <p>Experienced frontend developer with a passion for creating visually stunning and user-friendly websites.</p>
        </div>
        <div className="featured-text-btn">
          <button className="btn blue-btn">Hire Me</button>
          <button className="btn"><a href="./Sonali Sahoo Resume (2).pdf" target='_blank'>Download CV </a><i className="uil uil-file-alt"></i></button>
        </div>
        <div className="social_icons">
          <div className="icon"><i className="uil uil-instagram"></i></div>
          <div className="icon"><i className="uil uil-linkedin-alt"></i></div>
          <div className="icon"><i className="uil uil-dribbble"></i></div>
          <div className="icon"><i className="uil uil-github-alt"></i></div>
        </div>
      </div>
      <div className="featured-image">
        <div className="image">
          <img src="/sona.jpg" alt="avatar" />
        </div>
      </div>
    </section>
  );
};

export default Home;
