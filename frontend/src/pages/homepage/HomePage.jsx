import React from "react";
import "./homepage.css";

import back from "./../../assets/background_up.png";
import ground from "./../../assets/background_down.png";

import Instagram from "./../../assets/icon-ig.png";
import Twitch from "./../../assets/icon-twitch.png";
import Youtube from "./../../assets/icon-yt.png";
import Facebook from "./../../assets/icon-fb.png";

function Homepage() {
  return (
    <div className="homepage">
      <section className="hero">
        <img
          src={back}
          className="hero-bg"
          alt="IT Vlogs hero illustration"
        />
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
          src={ground}
          className="bottom-bg"
          alt="IT Vlogs bottom illustration"
        />

        <div className="social-icons">
          <a href="#" aria-label="Instagram">
            <img src={Instagram} alt="Instagram" />
          </a>

          <a href="#" aria-label="Facebook">
            <img src={Facebook} alt="Facebook" />
          </a>

          <a href="#" aria-label="Youtube">
            <img src={Youtube} alt="Youtube" />
          </a>

          <a href="#" aria-label="Twitch">
            <img src={Twitch} alt="Twitch" />
          </a>
        </div>
      </section>
    </div>
  );
}

export default Homepage;