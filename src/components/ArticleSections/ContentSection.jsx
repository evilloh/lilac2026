import { useState } from "react";

export default function ContentSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    { image: "../images/cat2.JPEG", caption: "Was I tired?" },
    { image: "../images/cat3.JPEG", caption: "I was tired." },
    {
      image: "../images/cat4.JPEG",
      caption: "Omg I wasn't tired, it's the games that suck",
    },
    { image: "../images/cat5.JPEG", caption: "Fuck every game suck now" },
    { image: "../images/cat6.JPEG", caption: "I guess I'll just play LoL" },
    {
      image: "../images/cat7.JPEG",
      caption: "Returnal was pretty good after all",
    },
    { image: "../images/cat8.JPEG", caption: "Shit it's Lilac time" },
  ];

  const handleImageClick = () => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <section>
      <h2>The Content</h2>
      <p>
        This year I want to be informative and I'll go over some games I played,
        mostly the Lilac candidates, and explain some of my thoughts on them.
        <br />
        I'll guide you through the content with this list so you know what to
        expect:
      </p>
      <figure className="carousel-container">
        <div
          className={`carousel-image ${
            isTransitioning ? "transitioning-out" : ""
          }`}
          onClick={handleImageClick}
          role="button"
          tabIndex={0}
          onKeyPress={(e) => e.key === "Enter" && handleImageClick()}
        >
          <img
            src={slides[currentSlide].image}
            alt={slides[currentSlide].caption}
            loading="lazy"
          />
        </div>
        <figcaption>{slides[currentSlide].caption}</figcaption>
      </figure>
    </section>
  );
}
