import "./Testimonials.css";

const testimonials = [
  { name: "Rahul Sharma", text: "Amazing platform for startups!" },
  { name: "Anjali Gupta", text: "Very professional and easy to use." },
  { name: "Vikram Patel", text: "Helped my company grow quickly." },
];

function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <h2>Testimonials</h2>

      <div className="grid">
        {testimonials.map((t, i) => (
          <div className="card" key={i}>
            <p>"{t.text}"</p>

            <h4>- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
