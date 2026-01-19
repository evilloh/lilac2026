import { useState } from "react";
import Dialog from "../Dialog";

export default function AAASection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <section>
      <h2>Let's go AAA then</h2>
      <p>
        I kinda forced myself to play{" "}
        <span onClick={() => setIsDialogOpen(true)} className="dialog-trigger">
          FF7 remasturbate
        </span>{" "}
        since Ivan me lo ha prestado, but then I just decided to move on with my
        life.
        <br />
        FF7 is an action game where you can parry, skills, so mi é venuta un po'
        voglia di parryare bene, quindi I tried Demon's Soul remake. It has
        huuuuge scores on reviews, but it was a shitty experience.
        <img
          src="../images/cat12.JPEG"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>
          I didn't have any demon souls screenshot, take this cat instead
        </figcaption>
      </p>
      <p>
        The game is basically a trial and error experience where you die a lot
        and learn from your mistakes. I get that for some people it's fun to
        percorrere the same area over and over again until you master it, but I
        really don't understand how people enjoy losing everything over and over
        again, percorrere the same torre over and over again because you found a
        new enemy and wasn't skilled enough to beat it.{" "}
        <a href="#rant2" id="rant">
          When a try for a skillcheck takes more than 2 minutes to me is a waste
          of time.
        </a>
      </p>
      <p>
        God of War Ragnarok was next
        <br />
        <img
          src="../images/gow.JPEG"
          alt="Sample header image"
          loading="lazy"
        />
      </p>
      <figcaption>
        Ooops non ho voglia di andare a mettere la pennetta nella play per tirar
        fuori gli screenshotss
      </figcaption>
      <p>
        Such wow. It's like the first one but slightly better, keeping in mind
        that it's hard to improve the first. I couldn't get engaged. Yes, I'd
        log in and play every other day and I guess I just needed to push a
        little more to fianlly click in with the story and overall world. Me
        kind of dropping this it's 100% my fault, but should I really blame
        myself for not pushing myself to play something that isn't that
        interesting? This is supposed to be fun, geez, who am I now, carlo??
      </p>
      <img
        src="../images/cat13.JPEG"
        alt="Sample header image"
        loading="lazy"
      />
      <figcaption>
        Bigolo rappresenta la mia stanchezza mentale verso i videogiochi
      </figcaption>

      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        imageSrc="../images/ff7-2.jpg"
        caption="cioé porcoggiuda che gattuso possa incularmi se questo non é meraviglioso da vedere"
      />
    </section>
  );
}
