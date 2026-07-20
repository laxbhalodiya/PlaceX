import "./Testimonials.css";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer",
    review:
      "PlaceX helped me land my first job within two weeks. The process was smooth and easy.",
  },
  {
    name: "Priya Patel",
    role: "Frontend Developer",
    review:
      "The platform is simple to use and offers genuine job opportunities from top companies.",
  },
  {
    name: "Amit Verma",
    role: "UI/UX Designer",
    review:
      "I found my internship through PlaceX. Highly recommended for students and freshers.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2>What Our Users Say</h2>

      <p className="testimonial-subtitle">
        Thousands of students trust PlaceX to start their careers.
      </p>

      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p className="review">"{item.review}"</p>

            <h3>{item.name}</h3>

            <span>{item.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;