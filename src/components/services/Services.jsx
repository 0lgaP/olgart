import React from "react";
import "./services.css";
import { ServicesList } from './services_alt.tsx';
import { MFTU, Probing, CustomDecor, Book, Contact, Birthday, Standup } from "./resume";
import alien from '../../assets/Bodyshot phone.png'

const Services = () => {
  return (
    <section id="workexperience">
      <br></br>
      <br></br>
      <h2>Cosmic Services</h2>

      <div className="container services__container">
        <ServicesList role={MFTU} />
        <ServicesList role={Probing} />
        <ServicesList role={CustomDecor} />

      </div>

    </section>
  );
};

export default Services;
