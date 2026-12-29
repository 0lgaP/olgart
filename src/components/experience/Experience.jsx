import React from "react";
import "./experience.css";

import Thumb from "../../assets/Taco.png"
import Cheek from '../../assets/Cheekhold.png'
import Leg from '../../assets/Folded.png'
import { Performance } from "./Performance.jsx";

const ExperienceBlock = () => {
  const items = [
    { service: "Alien Tarot Reading Hourly Rate ", estimate: 111.11 },
    { service: "Full Alien Set and Strike Rate", estimate: 22.22 },
    { service: "Online Alien Tarot Reading", estimate: 22.22 },
    { service: "Birthday Abduction and Ritual ", estimate: 111.11 },
  ];
  const illustration = [
    { service: "2 day b&w digital illustration ", estimate: 22.22 },
    { service: "4 day full colour digital Illustration of several humans, pets and others", estimate: 77.77 },
    {  service: "Screenprinting Apparel per item", estimate: 5.55} ,
     { service: "Screenprinting transfer for every print run", estimate: 40.00 },
  ];
  const PartyFavors = [
    { service: "Alien in a bottle Set of 11", estimate: 22.22 },
    { service: "UFOrnament set of 11", estimate: 77.77 },

  ];
  const CustomDecor = [
    { service: "Hand Painted Banner 2x5FT ", estimate: 222.22 },
    { service: "Hand Painted Tent side", estimate: 77.77 },
    { service: "Fancy Fabric Party Flags per foot", estimate: 3.33 },
    { service: "Custom Lined Table Cloth with fabulous trim 60x48IN", estimate: 111.11 },
    { service: "Custom Table skirt with elastic band opening 30L 60W 48D", estimate: 77.77 },
  ];
  return (
    <section >
      <br></br>
      <br></br>
      <div className="aliens">
        <img src={Thumb} />
        <img src={Cheek} />
        <img src={Leg} />
  
      </div>
      <h2>The Terrible Price List </h2>


      <article className="container experience__container">
        <div>
          <h3 style={{ marginLeft: "auto", marginBottom: "0", width: "fit-content" }} >🛸 All deliveries within the GTA are Complimentary</h3>
        <br></br>
        <h4 style={{ marginLeft: "auto", marginBottom: "20px", marginTop: "-30px", width: "fit-content" }} ><a href="mailto:alientorontoart@gmail.com">💌 Please use email to book or get a sameday service quote</a></h4>
<Performance title="Performance" items={items}/>
<br></br>
<Performance title="Party Favors" items={PartyFavors}/>
<br></br>
<Performance title="Illustration" items={illustration}/>
<br></br>
<Performance title="Custom Decor" items={CustomDecor}/>
        </div>
     
      </article>

    </section>
  );
};

export default ExperienceBlock;
