export default function DoorSection() {
  return (
    <section className="door-section">
      <div className="timeless-section">
        <div className="manuscript-bg"></div>

        <div className="timeless-image left">
          <img className="scroll-zoom"
            src="https://cdn.prod.website-files.com/6570e8a05181277af39c19d5/65ca9242ce2193f241cfadb6_Mask%20group%20(1).jpg"
            alt="Historic Interior"
          />
        </div>

        <div className="timeless-content">
          <span className="eyebrow">THE MANSION</span>

          <h2 className="timeless-title">
            TIMELESS <br />
            SUSQUEHANNA
          </h2>

          <p>
            Wright’s Ferry Mansion has been restored by the Louise Steinman von
            Hess Foundation with great care to accurately represent the period
            of 1700–1750.
          </p>

          <a href="#" className="timeless-btn">
            ABOUT THE MANSION <span>→</span>
          </a>
        </div>

        <div className="timeless-image right">
          <img className="scroll-zoom"
            src="https://cdn.prod.website-files.com/6570e8a05181277af39c19d5/65ca92551ed93146b1c8e913_Group%2017.jpg"
            alt="Mansion Exterior"
          />
        </div>
      </div>
    </section>
  );
}
