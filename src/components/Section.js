import React from 'react';
import './Section.css';
import image from '../images/yfulogo.jpg';


const Section = () => {
  return (
    <section className="section">
      <img 
        src={image}
        alt="yfulogo" 
        className="section-image"
      />
    </section>
  );
};

export default Section;