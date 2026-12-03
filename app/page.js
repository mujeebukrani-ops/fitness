import Nav from "./Nav";
import Chatbot from "./Chatbot";
import { ArrowRight, Play, Dumbbell, Trophy, Star, ClipboardList, HeartPulse, Apple, Clock, Flame, Flower2, Footprints, Medal, Building2, Heart } from "lucide-react";

const features = [
  [ClipboardList, "Personalized Workout Plans"], [HeartPulse, "Expert Trainers"], [Dumbbell, "Modern Equipment"], [Apple, "Nutrition Guidance"], [Clock, "24/7 Support"],
];
const programs = [
  [Flame, "Weight Loss Plan", "Burn Calories & Get Fit", "weight-loss"],
  [Dumbbell, "Muscle Building", "Build Strength & Size", "muscle"],
  [Flower2, "Yoga & Wellness", "Balance Mind & Body", "yoga"],
  [Footprints, "Cardio Fitness", "Boost Endurance", "cardio"],
];
const perks = [[Medal, "Certified Trainers", "Professional & Qualified"], [Building2, "State-of-the-Art Gym", "Top-Notch Facilities"], [Heart, "Healthy Lifestyle", "For a Better Tomorrow"]];
const reviews = [
  ["Ayesha Khan", "ayesha", "Daily Pulse Fitness has completely changed my life. I feel stronger and more energetic!"],
  ["Usman Raza", "usman", "Excellent trainers and amazing environment. Highly recommended!"],
  ["Sara Ahmed", "sara", "The best fitness center in town. Professional and friendly staff!"],
];
const img = (n) => ({ backgroundImage: `url(/images/${n}.jpg), linear-gradient(135deg,#2a2d35,#0d0f14)` });

function Label({ children }) {
  return <p className="label"><span />{children}</p>;
}

export default function Home() {
  return (
    <main>
      <section className="hero" style={img("hero")}>
        <div className="hero-shade" />
        <Nav />
        <div className="wrap hero-body">
          <p className="tag">Your Health. Our Priority.<span /></p>
          <h1>Daily Pulse<br />and <b>Fitness</b></h1>
          <p className="sub">Train Harder. Live Healthier. Feel Stronger.</p>
          <p className="lead">Get in shape with expert guidance, modern facilities and personalized workout plans.</p>
          <div className="cta">
            <a href="#contact" className="btn">Start Your Journey <ArrowRight size={18} /></a>
            <a href="#about" className="btn ghost">Learn More <Play size={14} fill="currentColor" className="dot" /></a>
          </div>
          <ul className="stats">
            <li><Dumbbell size={34} /><div><strong>200+</strong><small>Happy Members</small></div></li>
            <li><Trophy size={34} /><div><strong>5+</strong><small>Years Experience</small></div></li>
            <li><Star size={34} fill="currentColor" /><div><strong>4.9/5</strong><small>Client Rating</small></div></li>
          </ul>
        </div>
              </section>

      <section className="wrap features">
        {features.map(([Icon, t]) => <div key={t} className="feature"><Icon size={40} strokeWidth={1.6} /><span>{t}</span></div>)}
      </section>

      <section id="programs" className="wrap programs">
        <div className="head">
          <div><Label>Our Fitness Programs</Label><h2>Choose Your Plan</h2></div>
          <a href="#programs" className="btn outline">View All Programs <ArrowRight size={14} /></a>
        </div>
        <div className="cards">
          {programs.map(([Icon, t, s, f]) => (
            <a href="#contact" key={t} className="card" style={img(f)}>
              <div className="card-shade" />
              <Icon size={30} className="y" />
              <div><strong>{t}</strong><small>{s}</small></div>
              <span className="go" aria-hidden><ArrowRight size={16} /></span>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <div className="about-img" style={img("gym")} role="img" aria-label="Gym floor with free weights" />
        <div className="about-body">
          <div>
            <Label>About Daily Pulse Fitness</Label>
            <h2>A Healthier You,<br />A Happier Life</h2>
            <p>At Daily Pulse and Fitness, we believe fitness is not just about workouts — it&apos;s a lifestyle. Our mission is to help you achieve your fitness goals with the right training, support and motivation.</p>
            <a href="#contact" className="btn btn-sm">Learn More <ArrowRight size={14} /></a>
          </div>
          <ul className="perks">
            {perks.map(([Icon, t, s]) => <li key={t}><span className="badge"><Icon size={22} /></span><div><strong>{t}</strong><small>{s}</small></div></li>)}
          </ul>
        </div>
      </section>

      <section id="contact" className="reviews">
        <div className="wrap">
          <div className="head">
            <div><Label>What Our Members Say</Label><h2>Real People. Real Results.</h2></div>
            <a href="#contact" className="btn outline dark">View More Reviews <ArrowRight size={14} /></a>
          </div>
          <div className="r-grid">
            <p className="slogan">Stronger<br />Than Yesterday<i /></p>
            {reviews.map(([n, f, q]) => (
              <figure key={n} className="review">
                <div className="avatar" style={img(f)} aria-hidden />
                <figcaption><strong>{n}</strong><span className="stars" aria-label="5 out of 5 stars">★★★★★</span></figcaption>
                <blockquote>“{q}”</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Chatbot />
    </main>
  );
}
