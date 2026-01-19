import { useState } from "react";

export default function LetItOutSection() {
  const [currentImage, setCurrentImage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const images = [
    {
      src: "https://drive.google.com/thumbnail?id=1tKiPOMq2SBszNWn5BTHePuglkXuh30bV&sz=w2000",
      caption: "Cioé vabbé io non ci credo che sta immage é un in game render",
    },
    { src: "../images/cat11.JPG", caption: "this is a cat too" },
  ];

  const handleImageClick = () => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <section>
      <h2>Let's sacarlo fuera ahora</h2>
      <p>
        The "problem" with this year of gaming for me was that I played Clair
        Obscur: Expedition 33 when it came out, in late April.
        <br />
        The game was so good that every other game after it felt sin sal, very
        gray, I wasn't interested. It's a common feeling that you get when you
        finish a good book or whatever and you feel empty and can't engancharte
        on something else.
      </p>
      <p>
        Yes, you don't have to read all the lilac to understand who's the
        winner, which will probably be the most obvious winner out there with
        Silksong for Pezzo, the <strong>2026 LILAC</strong> for me is{" "}
        <strong>Clair Obscur: Expedition 33</strong>
      </p>
      <img
        src="../images/cat10.JPEG"
        alt="Sample header image"
        loading="lazy"
      />
      <figcaption>
        El Tió ha regalado el lilac a Clair Obscur: Expedition 33
      </figcaption>
      <p>
        I already had some kind of stanchezza from videogames I must admit, I
        finished last year with Xenoblade Chronicles 3 which was a{" "}
        <a href="#hoursLong2" id="hoursLong">
          100+ hours single player story heavy game
        </a>
        , which always leaves you a little con la testa tra le nuvole after.{" "}
        <a href="#tutorial2" id="tutorial" className="target-back">
          The first 20 hours
        </a>{" "}
        are like a tutorial where you just kind of explore and get to know the
        characters.
      </p>
      <p>
        Then I tried to play FF7 Remake remasturbate whatever the name is, the
        second one. It was really pretty and I really liked the graphics and
        every time I played it I would think "this is the game I would have
        dreamed of when I was a kid", but it didn't really click with me.
        <br />
        The game gave you{" "}
        <a href="#rantrats2" id="rantrats">
          huge sections where you could explore and complete all the
          collezionabili before moving on
        </a>
        , which I thought I wanted to do since everything is so beautiful, but I
        ended up losing interest in the game overall and grew tired of it.
      </p>
      <figure>
        <div className="media">
          <img
            src={images[currentImage].src}
            alt="Sample header image"
            loading="lazy"
            onClick={handleImageClick}
            className={isTransitioning ? "transitioning" : ""}
            style={{ cursor: "pointer" }}
          />
        </div>
        <figcaption>{images[currentImage].caption}</figcaption>
      </figure>
    </section>
  );
}
