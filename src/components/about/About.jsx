import React, { useState } from "react";
import "./about.css";
import olga_head from "../../assets/Phone circle.png";
import olga from "../../assets/Cow head cutout.png";
import Reveal from "./Reveal";


const About = () => {
  const [over, setOver] = useState(false);
  return (
    <section id="about">
      <div className="about__container"

      >
        <div
          className="about__me"
          onMouseOver={() => setOver(true)}
          onMouseOut={() => setOver(false)}

        >
          <img
            className={over ? "about__me-image" : "about__me-cartoon"}
            src={over ? olga_head : olga}
            alt=""
          />
        </div>
        <div className="about__card">
          <p>
          ✨🐄 Greetings Cosmic Citizen!
            <br></br>
            <br></br>
            👽 It is I, Alien Toronto, Tarot Reader who annoys the stars! <br></br>
          </p>
      
          <p>
          🛸 Offering Alien Tarot Readings, Illustration and Custom Decor for GTA and surrounding area
           


            <br></br>
        
            🛸 Make first contact and <Reveal /> 
      
          </p>


        </div>
      </div>
    </section>
  );
};

export default About;
