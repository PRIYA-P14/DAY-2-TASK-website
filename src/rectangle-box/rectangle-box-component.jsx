import React from "react";
import { RectangleBoxStyle } from "./rectangle-box-style";

export default function RectangleBox() {
  return (
    <RectangleBoxStyle>

      <div className="aptitude">
        <h1>Aptitude Guru Hem</h1>
        <h2>At AGH, we shape futures and build skills that </h2>
        <h3>empower you to lead.</h3>
      </div>

        <div className="symbol">
          <h1>A Symbol of Excellence in Placement Training</h1>
          <p>Aptitude Guru Hem was born from the aspiration to create a learning environment that inspires greatness.
            Our founder, driven by personal experiences and a desire to make a difference,
          established the company with a mission to empower students with the right skills and mindset for success.</p>
          </div>
      <div className="pill-box">
        <h1>Learners Today, Leaders Tomorrow</h1>
        <p>
          With our continuous research and development, we provide you with an
          excellent Aptitude training.
        </p>
      </div>
    </RectangleBoxStyle>
  );
}