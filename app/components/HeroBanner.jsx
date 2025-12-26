import Image from "next/image";

export default function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="container-fluid p-0">
        <div className="row g-0 min-vh-100">

          {/* LEFT CONTENT */}
          <div className="col-lg-6 d-flex align-items-center hero-content">
            <div className="content-wrapper">
              <span className="hero-top">WRIGHT'S FERRY MANSION</span>

              <h1 className="hero-title">
                DISCOVER <br />
                <span>18TH CENTURY</span> <br />
                RURAL LIFE <br />
                IN PENN.
              </h1>

              <p className="hero-desc">
                A historic house museum, the 1738 Wright’s Ferry Mansion celebrates
                important examples of pre-1750 fine art.
              </p>

              <a href="#" className="hero-btn">
                LEARN MORE <span>→</span>
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6 hero-image">
            <Image
              src="https://i.pinimg.com/1200x/e5/00/1d/e5001d68eb9e1eaeef779c8562ed95ed.jpg"
              alt="Historic Interior"
              fill
              priority
              sizes="50vw"
              className="hero-img"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
