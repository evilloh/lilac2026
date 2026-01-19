import { useState } from "react";
import Dialog from "../Dialog";

export default function WinnerSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSoulsDialogOpen, setIsSoulsDialogOpen] = useState(false);
  const [isManaDialogOpen, setIsManaDialogOpen] = useState(false);

  return (
    <section>
      <h2 id="lilac2026">
        April 24, 2025
        <a
          href="#linkToLilac"
          className="return-icon"
          aria-label="Return to top"
        >
          ⌃
        </a>
      </h2>
      <img
        src="../images/cat14.JPEG"
        alt="Sample header image"
        loading="lazy"
      />
      <figcaption>
        Una foto di un gatto davvero del 24 di aprile, bigolo is happy to see a
        particular game come out
      </figcaption>
      <p>
        I started it with the same "meh" vibes of playing yet another game that
        I'm not super interested in, but with some hype and expectations from
        the reviews. <br />
        The game starts really well, in the first
        <a href="#hoursLong" id="hoursLong2" className="target">
          {" "}
          30 minutes{" "}
        </a>
        you get WOWed by the story, the art, the acting and you get introduced
        to the combat system.
        <br />
        <img
          src="../images/exp1.png"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>
          This is the first area of the game basically, when you realise che da
          questo gioco ti puoi aspettare una grande storia
        </figcaption>
      </p>
      <p>
        There's no need to{" "}
        <a href="#rantrats" id="rantrats2">
          kill the fucking rats of some old woman's house
        </a>
        . The game goes straight to the point, and this is what the game does
        thruought the whole experience.
      </p>
      <p>
        I call it experience since it's one of those games that shines for the
        story, people who don't really click with the gameplay could enjoy the
        game anyways, and it's one of those games that should be seen on youtube
        if not played.
      </p>
      <img src="../images/exp2.png" alt="Sample header image" loading="lazy" />
      <figcaption>Very beginning, very emotions</figcaption>
      <p>
        The characters are so well written, different and well acted that it
        really feels like a move. You don't need to take a cup of tea with your
        silent protagonist to grow some fake ass relationship. Here there's
        still some kind of relationship management but it's concise and still
        feels powerful. Point to Exp33.
      </p>
      <p>
        The combat is a mix of turn based combat with action timed events for
        parrying and dodging. You could play the game without parrying, but it
        would be missing the best part of the gameplay. Exp33 doesn't invent
        anything new, it just mixes some mechanics from other games and they
        work perfectly well together. And here, in my lilac, I'll be pesado and
        rompere i coglioni over how good it is.
      </p>
      <img src="../images/cat15.jpg" alt="Sample header image" loading="lazy" />
      <figcaption>
        Dia represents me explaining in italian how good exp33 is
      </figcaption>
      <h3>The combat</h3>
      <p>
        The combats are{" "}
        <span onClick={() => setIsDialogOpen(true)} className="dialog-trigger">
          magnificiosisticosamente
        </span>{" "}
        rewarding.
        <br />
        <br />
        They give the player the chance to test their reflexes skills just like
        if it was a "souls game". But let's open a big parenthesis about that:{" "}
        <span
          onClick={() => setIsSoulsDialogOpen(true)}
          id="bigrant"
          className="dialog-trigger"
        >
          the souls genre
        </span>
        <br />
        <br />
        <a href="#rant" id="rant2">
          The combat in Exp33 is rewarding from the first moment you play it, it
          doesn't waste your time by forcing a lot of backtracking{" "}
        </a>{" "}
        (you die and you start over from a nearby checkpoint) and most
        importantly even in the unfair situations you still have a chance to
        survive. <br />
        <br />
        <img
          src="../images/cat31.jpeg"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>this is Dia and Nit's little brother!</figcaption>
        <br />
        The last part is what gets me most hyped about the gameplay: you might
        have 1hp on one of the three fighting characters and you still can
        recover from it. Make a good dodge and you can revive an ally. <br />
        You have a chance more to dodge now, you do that well and you have three
        allies fighting now, get ready to heal! You dodge again? You are back on
        your feet and ready to take on the enemy. It's the best version of "let
        me run to the corner and heal hoping the enemy doesn't hit me while
        drinking the potion". <br />
        <br />
        <img
          src="../images/cat32.jpeg"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>a rant over the potions noooooooooooo</figcaption>
        Potions, let's talk about them. I've always found kind of dumb the
        potion management in RPGs honestly. You buy or find them, end up never
        using them because "you never know when you'll need to use that ONE
        elixir" and finish the last boss of the game with 32 elixir that you
        still refuse to use. Mana looks dumb once you have mana potions, so the
        mana management{" "}
        <span
          onClick={() => setIsManaDialogOpen(true)}
          className="dialog-trigger"
        >
          (mana-gement)
        </span>{" "}
        is directly tied to how many mana potions you have, which to me seems
        very shallow and simple. <br />
        <img
          src="../images/cat34.jpeg"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>a cat in a sacchetto, just because</figcaption>
        <br /> Exp33 gives you an - upgradable - limited amount of potions /
        revives that you refill at every save point. This means that a boss
        fight will always have potions, but you still need to manage them
        mindfully. It gives depth and strategy to this kind of resources
        management in my opinion. <br />
        <br />
        <img
          src="../images/exp3.png"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>
          an exp33 image, this is still a lilac alessio! such nice art design
          and detail even in the most hidden and common places
        </figcaption>{" "}
        <br />I love it's a turn based combat, so it doesn't make feel you
        anxious. You have that 1hp situation? You're obviously nervioso, you
        feel the adrenaline rush, your blood is pumping through your veins hard,
        but you don't have shaky hands that fuck up your entire run because you
        were pillado desprevenido from a monster coming out from a corner and
        you got scared. You can breath in, make your turn and prepare to fail
        all the parry attempt for the next enemy attack, in a proper human
        manner. <br />
        <br />
        <img
          src="../images/exp4.png"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>simple, yet majestuoso</figcaption>
        <br />
        Another thing that I really love is how you don't need to wait{" "}
        <a id="tutorial2" href="#tutorial">
          20+ hours
        </a>{" "}
        of gameplay before seeing how the different builds can interact with of
        gameplay before seeing how the different builds can interact with each
        other. <br />
        You can equip "Picto"s that improve some of your stats and give you some
        bonus and additionally each character has a talent tree that unlocks
        abilities. Every ability and picto can unlock a different play style
        that fits better your gameplay. All this very early in the game, since
        you're finding pictos/weapons/leveling up since the beginning.
        <br />
        <br />
        <img
          src="../images/cat35.jpeg"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>santo cielo sto lilac é infinitoooo</figcaption>
        <br />
        This game shits in the face of all those games who are slaves by their
        genre and feel like must repeat the same mistakes over and over. No. You
        can mix and match, you can improve, you can take a different direction
        and stay true to your genre.
        <br />
        <img
          src="../images/cat36.jpeg"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>me duermoooooo</figcaption>
        Ok, before i stop praising this masterpiece one last thing, which is the
        best: the music. I love Nobuo Uematsu's music so much, but this game
        probably beat it or at least lo iguala in my personal clasifica. <br />
        <img
          src="../images/cat37.jpeg"
          alt="Sample header image"
          loading="lazy"
        />
        <figcaption>HA FINITOOO??</figcaption>
        <br />
        No, it's not a game for everyone, since if you don't like parrying you
        won't like it. But the story, the music and the graphics are just one of
        the best examples of art in videogames ever and ever.
      </p>
      <img
        src="../images/cat38.jpeg"
        alt="Sample header image"
        loading="lazy"
      />
      <figcaption>sveglia raga si va a casaaa</figcaption>
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        imageSrc="../images/cat16.JPEG"
        caption="Me la sono inventato peró vi regalo un cutey gatto"
      />

      <Dialog
        isOpen={isSoulsDialogOpen}
        onClose={() => setIsSoulsDialogOpen(false)}
        imageSrc="../images/cat17.JPEG"
        captionJsx={
          <>
            I give you a cat in advance and warn you, this is me ranting on
            soulslikes just because it's my lilac and I can do it, but you don't
            necessarily have to read it. If you're ready click{" "}
            <a
              href="/souls-rant.html"
              style={{ fontWeight: "700", textDecoration: "underline" }}
            >
              HERE
            </a>
            , otherwise close the window or go back clicking{" "}
            <span
              onClick={() => setIsSoulsDialogOpen(false)}
              style={{
                fontWeight: "700",
                textDecoration: "underline",
                cursor: "pointer",
              }}
            >
              HERE
            </span>
          </>
        }
      />

      <Dialog
        isOpen={isManaDialogOpen}
        onClose={() => setIsManaDialogOpen(false)}
        imageSrc="../images/cat33.jpeg"
        caption="here's a cat for the mana-gement joke"
      />
    </section>
  );
}
