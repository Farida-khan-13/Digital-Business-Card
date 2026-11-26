
import BusinessCard from "./BusinessCard";

function Hero() {
  const sampleData = {
    name: "Alex Morgan",
    role: "Creative Professional",
    company: "Studio North",
    phone: "+91 98765 43210",
    email: "alex@example.com",
  };

  return (
    <section className="hero">
      <div className="hero-text">
        <span className="eyebrow">YOUR DIGITAL IDENTITY</span>

        <h1>
          Your identity.
          <br />
          <span>Your impression.</span>
        </h1>

        <p>
          Create a digital business card that introduces
          you professionally. Simple, elegant and ready
          to share.
        </p>

        <a href="#create" className="primary-btn">
          Create your card <span>↗</span>
        </a>

        <div className="hero-note">
          <span>✦</span> Simple to create. Easy to share.
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-label">
          A BETTER WAY TO CONNECT
        </div>

        <BusinessCard data={sampleData} variant="sample" />

        <div className="visual-caption">
          <span>01 / 01</span>
          <span>YOUR NEXT INTRODUCTION</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
