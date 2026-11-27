
const services = [
  "Web Design",
  "Branding",
  "Custom Systems",
  "SEO & Analytics",
];

export default function ServicesMarquee() {
  return (
    <section className="services-marquee">
      <div className="marquee-track">
        {[0, 1, 2, 3].map((group) => (
          <div className="marquee-group" key={group}>
            {services.map((service, index) => (
              <div className="marquee-item" key={index}>
                <span>{service}</span>
                <span className="marquee-star">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

