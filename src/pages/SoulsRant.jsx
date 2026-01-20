import { useState } from "react";
import { Link } from "react-router-dom";
import Dialog from "../components/Dialog";

export default function SoulsRant() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isPiccoloDialogOpen, setIsPiccoloDialogOpen] = useState(false);

  return (
    <div className="page">
      <div className="shell">
        <article className="card prose">
          <header className="hero">
            <h1>My Rant on Soulslikes</h1>
            <p className="subtitle">
              A completely subjective opinion about why I struggle with the
              souls genre
            </p>
          </header>

          <section style={{ padding: "clamp(18px, 3.2vw, 34px)" }}>
            <img
              src="/images/cat18.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>Cats will help you get through this rant</figcaption>

            <h2>The Souls Genre</h2>
            <p>
              It comes from the souls series, which are characterised by the
              high difficulty for the need of good reflexes to beat the game and
              for the concept of "losing souls".
            </p>

            <p>
              The losing souls part is what triggers me the most. It's ok to
              responsabilize the player for their mistakes, but I find it unfair
              to punish them.
            </p>

            <img
              src="/images/cat19.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>
              Bigolo is judging you for being bad at sekiro
            </figcaption>

            <h3>Why a souls like?</h3>
            <p>
              Let's dive in with what is attractive for those kind of games: the
              challenge. The body feels good after achieving something that
              needed work to get. The "reward" is some dopamine or serotonin
              shit that goes into your brain. I'm no scientist but that's how it
              works, trust me. So what is the challenge, the work you put effort
              in, and what is the trigger of the reward?
            </p>
            <img
              src="/images/cat20.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>
              You're probably just like bigolo right now if you're reading this
            </figcaption>
            <p>
              Let's take this year's example before Exp33: Demon's Souls. You
              climb up a tower beating a lot of enemies. You go from room to
              room, you see what kind of enemies have that room, you see the
              enemies and prepare yourself. Every now and then every room you go
              in have new enemies with new combat patterns, which means you're
              not 100% sure what you're going to expect. Sometimes it's fair,
              sometimes it's not, but it's all about reflexes.
            </p>
            <img
              src="/images/cat21.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>Bigolo pensando: "ma non ha ancora smesso?"</figcaption>
            <p>
              It means that if you don't have the reflexes you lose the fight.
              An important difference between other action games is that one-two
              or three hits at most if not healed usually end up killing you.
            </p>
            <img
              src="/images/cat22.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>diocane non smetteeeee</figcaption>
            <h3>Il porco dio</h3>
            <p>
              What happens if you get killed? You lose all the experience on
              site, you might get it back but only if you retrieve it before
              dying again, otherwise it's lost. You get ported back to the very
              far end of the dungeon since the campfires are few and distanced
              from each other.
            </p>
            <img
              src="/images/cat23.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>
              Imagine having to read how a souls like works in a lilac...
            </figcaption>
            <p>
              This is supposed to make your every one move important, the more
              stakes are in gioco the more you feel the reward. I don't like it
              since it feels very artificial, the importance of the experience
              is given to how much time I'm wasting looping through the runs
              instead of mettere su un piedistallo the actual skill challenge.
            </p>
            <img
              src="/images/cat24.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>
              Bigolo is waiting for some interesting content in this rant
            </figcaption>
            <p>
              Going back to the question:{" "}
              <strong>
                <span
                  onClick={() => setIsDialogOpen(true)}
                  className="dialog-trigger"
                >
                  what is the challenge, the work you put effort in, and what is
                  the trigger of the reward?
                </span>
              </strong>
            </p>

            <p>
              The challenge is not receive any damage before reaching the boss
              and then fight the boss without dying using your skills, reflexes
              and study of the patterns of the boss.
            </p>

            <img
              src="/images/cat26.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>zzzzzz</figcaption>

            <h3>Learning Patterns</h3>
            <p>
              <strong>
                <span
                  onClick={() => setIsPiccoloDialogOpen(true)}
                  className="dialog-trigger"
                >
                  Piccolo inciso:
                </span>
              </strong>{" "}
              How do you learn a pattern of a boss? By repeating it over and
              over if you're not skilled enough to dodge stuff, that's why to me
              is BS to force the player to spend minutes pathing and dodging
              stuff BEFORE the boss. You learn the boss by fighting it, if the
              design of the game puts obstacles that mi impediscono to actually
              go and fight the boss... what's the fucking deal then???
            </p>
            <img
              src="/images/cat28.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>
              Rivalutando le mie scelte di vita sapendo che sto ancora leggendo
              questo
            </figcaption>
            <h3>Why Exp33 Does It Better</h3>
            <p>
              In Exp33 the challenge is learning a pattern and dodging it with
              reflexes. The reward is the immediate reaction in the battle that
              gives you a counterattack or saves you another turn.
            </p>
            <img
              src="/images/cat29.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>Cmon you can wake up now</figcaption>
            <p>
              We might say that Demon's Souls is a Stephen King book,
              overflowing with slow and - some might say - useless descriptions
              and Exp33 is a TikTok feed, with constant dopamine rush
              injections.
            </p>
            <img
              src="/images/cat299.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>
              Nit is surprised that the paragone you just made might actually be
              interesting
            </figcaption>
            <p>
              You might have felt a little hatred from me talking about the
              soulslike genre thorough this Lilac so you might think I'm biased,
              and I am, but what I'm praising here is probably objectively true.
            </p>
            <img
              src="/images/cat30.JPEG"
              alt="Sample header image"
              loading="lazy"
            />
            <figcaption>
              Here a sexy Dia as prize for arrivare fino a qua
            </figcaption>
            <p>
              <Link to="/#bigrant">← Back to the Article</Link>
            </p>

            <Dialog
              isOpen={isDialogOpen}
              onClose={() => setIsDialogOpen(false)}
              imageSrc="/images/cat25.JPEG"
              caption="this wasn't supposed to be clickable but I already sottolineato in strong it so I put another cat anyways"
            />

            <Dialog
              isOpen={isPiccoloDialogOpen}
              onClose={() => setIsPiccoloDialogOpen(false)}
              imageSrc="/images/cat27.JPEG"
              caption="Dia: PICCOLO INCISO?? CIOÉ SERVONO GLI INCISI ADESSO MALEDIZIONE??, Nit: Dio mio perdona i miei peccati cosa ho fatto per meritarmi questo"
            />
          </section>
        </article>
      </div>
    </div>
  );
}
