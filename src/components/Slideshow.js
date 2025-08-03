import React, { useState } from 'react';
import './Slideshow.css';
import slide1 from '../assets/slide1.jpg';
import slide2 from '../assets/slide2.jpg';
import slide3 from '../assets/slide3.jpg';
import slide4 from '../assets/slide4.jpg';
import slide5 from '../assets/slide5.jpg';

const slides = [
  { image: slide1, text: "Happy Friendship Day en thangameeeee! 💕 Thankyou for existing dear am very grateful chellakutti!!" },
  { image: slide2, text: "Forever my person 💗!!mwahhhhh LOVE YOU DEARRRRR!" },
  { image: slide3, text: "Thankyou for staying by my side no matter what and believing in me always! You have seen me at my best and at my worst and everything inbtw but never a moment left my side what more can i ask god for enna puniyam na pannen i dont know gurl!!" },
  { image: slide4, text: "You're my human diary,my safe place, my home,my amma also,my roman empire in short my everything......enaiku na epdi iruken na you are the main reason thankyou for shaping me and bringing the best in me always" },
  { image: slide5, text: "Here's to endless memories🥂!! Nits loves you always and will always have your back thangameyyyyyyyy!" },
];

export default function Slideshow() {
  const [index, setIndex] = useState(0);

  return (
    <div className="slideshow">
      <img src={slides[index].image} alt="friend" className="slide-img" />
      <p className="slide-text">{slides[index].text}</p>
      <div className="nav-buttons">
        <button onClick={() => setIndex(index - 1)} disabled={index === 0}>◀ Back</button>
        <button onClick={() => setIndex(index + 1)} disabled={index === slides.length - 1}>Next ▶</button>
      </div>
    </div>
  );
}
