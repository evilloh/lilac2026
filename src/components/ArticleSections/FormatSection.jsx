export default function FormatSection() {
  return (
    <section>
      <h2>The Format</h2>
      <p>
        This year's format will please everyone: cats. I'll just shove cats in
        the article to make it easier to read. Also, the real lilac part is{" "}
        <a href="#lilac2026" id="linkToLilac">
          THIS one
        </a>
        , the winner description and everything so you can skip the long artcile
        of me ranting about videogames during 2025.
        <br />
        The rest of the content is just something you might read if you're
        interested in knowing my 2026 gaming year
      </p>
      <figure>
        <div className="media">
          <img
            src="../images/cat1.JPEG"
            alt="Sample header image"
            loading="lazy"
          />
        </div>
        <figcaption>
          Bigolo is definitely not reading all my lilac and you shouldn't either
        </figcaption>
      </figure>
    </section>
  );
}
