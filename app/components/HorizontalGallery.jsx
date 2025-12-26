import Image from "next/image";

const cards = Array(7).fill({
  title: "Balance & Power",
  subtitle: "Foundry Series",
  img: "/images/item1.png",
});

export default function HorizontalGallery() {
  return (
    <section className="horizontal-section">
      <div className="horizontal-track">
        {cards.map((card, index) => (
          <div className="h-card" key={index}>
            <Image src={card.img} alt={card.title} width={300} height={300} />
            <h3>{card.title}</h3>
            <p>{card.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
