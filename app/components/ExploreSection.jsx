
export default function ExploreSection() {
  return (
<section className="explore-mansion">
  <div className="explore-wrapper">

    {/* LEFT FULL IMAGE */}
    <div className="explore-left">
      <img
        src="https://cdn.prod.website-files.com/6570e8a05181277af39c19d5/65ca927512ac6aac73cad1a5_Group%2064%20squoosh.jpg"
        alt="Garden view from mansion"
      />
    </div>

    {/* RIGHT CONTENT AREA */}
    <div className="explore-right">

      {/* FLOATING FABRIC IMAGE */}
      <div className="fabric-float">
        <img
          src="https://cdn.prod.website-files.com/6570e8a05181277af39c19d5/65ca9281918db7611e95ddf1_Group%2065%20squoosh.jpg"
          alt="Historic fabric"
        />
      </div>

      <div className="explore-content">
        <span className="explore-eyebrow">VIRTUAL TOUR</span>

        <h2 className="explore-title">
          EXPLORE <em>the</em><br />
          MANSION
        </h2>

        <p>
          Explore Wright’s Ferry Mansion while online with our interactive
          virtual tour experience. Guided by the late Joseph Keller Kindig,
          III, an internationally recognized authority on American decorative
          arts and design, as well as both an advisor to the von Hesses
          regarding the furnishing of Wright’s Ferry Mansion and a one-time
          board member of the Louise Steinman von Hess Foundation.
        </p>

        <p>
          Our virtual tours of individual rooms provide comprehensive and
          immersive looks at the daily life of 18th-century Susanna Wright.
        </p>

        {/* SMALL PORTRAIT IMAGE */}
        

        <a href="#" className="explore-link">
          EXPLORE THE MANSION <span>→</span>
        </a>
      </div>

    </div>

  </div>
</section>



  );
}
