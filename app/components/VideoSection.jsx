export default function VideoSection() {
  return (
    <section className="video-hero">

      {/* LEFT OFF-WHITE STRIP */}
      <div className="video-left-strip"></div>

      {/* VIDEO */}
      <video
        className="hero-video"
        src="/video/museum.mp4"   // ✅ correct path
        autoPlay
        muted
        loop
        playsInline
      />

      {/* FLOATING THUMBNAIL */}
      <div className="video-thumbnail">
        <img
          src="https://cdn.prod.website-files.com/6570e8a05181277af39c19d5/65ca92a1e2fb4c0a795853ea_Group%2068.jpg"
          alt="Interior preview"
        />
      </div>

    </section>
  );
}
