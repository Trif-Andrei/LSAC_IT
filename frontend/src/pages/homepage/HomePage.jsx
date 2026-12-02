
import React from "react";
import "./homepage.css";

import turttleImg from "./../../assets/turttle.png";
import mirrorImg from "./../../assets/mirror.png";
import selfiestickImg from "./../../assets/selfiestick.png";
import logoSvg from "./../../assets/logo.svg";

import Instagram from "./../../assets/icon-ig.png";
import Twitch from "./../../assets/icon-twitch.png";
import Youtube from "./../../assets/icon-yt.png";
import Facebook from "./../../assets/icon-fb.png";

function Homepage() {
  return (
    <div className="homepage">


      <section className="hero">

        <img
          src={turttleImg}
          className="turtle turtle-top"
          alt="Turtle"
        />

        <img
          src={selfiestickImg}
          className="selfie selfie-top"
          alt="Selfie stick"
        />

        <div className="hero-logo">
          <img src={logoSvg} alt="Vlog IT logo" />
          <h1>VLOGS</h1>
        </div>

      </section>

      <section className="welcome">
        <h2>
          Bine ai venit la platforma de vloguri a
          <br />
          departamentului de IT!
        </h2>
      </section>

      <section className="bottom-section">

        <img
          src={selfiestickImg}
          className="selfie selfie-bottom"
          alt="Selfie stick"
        />

        <img
          src={turttleImg}
          className="turtle turtle-bottom"
          alt="Turtle"
        />

      </section>

      <div className="social-icons">

        <a href="#">
          <img src={Instagram} alt="Instagram" />
        </a>  

        <a href="#">
          <img src={Facebook} alt="Facebook" />
        </a>

        <a href="#">
          <img src={Youtube} alt="Youtube" />
        </a>

        <a href="#">
          <img src={Twitch} alt="Twitch" />
        </a>

      </div>  

    </div>
  );
}

export default Homepage;
