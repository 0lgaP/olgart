import React from "react";
import "./experience.css";
import { FullDevExperience } from "./experiance.tsx";
import { DevSkills, SoftSkills, ArtSkills, AlienBirthday, AlienBusker, AlienTorontoParty } from "./resume";
import Thumb from "../../assets/Taco.png"
import Cheek from '../../assets/Cheekhold.png'
import Leg from '../../assets/Folded.png'
import MissALien from '../../assets/Blur _ leg up.png'
import { Performance } from "./ExperianceList.jsx";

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
    { service: "Screenprinting Apparel per item", estimate: 5.55 },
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
      <h2>The Terrible Price List </h2>
      <div className="aliens">
        <img src={Thumb} />
        <img src={Cheek} />
        <img src={Leg} />
      </div>


      <article className="container experience__container">

          <div>

            <h3>Performance</h3>

     
          <table className="service__table">
          <colgroup>
    <col style={{ width: "66.67%" }} />
    <col style={{ width: "33.33%" }} />
  </colgroup>
            <thead>
              <tr>
                <th>Service</th>
                <th>Estimate</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item, index) => (
                <tr key={index}>
                  <td>{item.service}</td>
                  <td>${item.estimate.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
<br></br>
          <h3>Illustration</h3>

     
<table className="service__table">
<colgroup>
<col style={{ width: "66.67%" }} />
<col style={{ width: "33.33%" }} />
</colgroup>
  <thead>
    <tr>
      <th>Service</th>
      <th>Estimate</th>
    </tr>
  </thead>

  <tbody>
    {illustration.map((item, index) => (
      <tr key={index}>
        <td>{item.service}</td>
        <td>${item.estimate.toFixed(2)}</td>
      </tr>
    ))}
  </tbody>
</table>
</div>
     
      </article>

    </section>
  );
};

export default ExperienceBlock;
