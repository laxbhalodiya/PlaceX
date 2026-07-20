import "./Companies.css";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Infosys",
  "TCS",
  "Wipro",
  "IBM",
  "Accenture",
];

const Companies = () => {
  return (
    <section className="companies">
      <h2>Trusted by Top Companies</h2>

      <p className="companies-subtitle">
        Discover opportunities from the world's leading companies.
      </p>

      <div className="companies-grid">
        {companies.map((company) => (
          <div className="company-card" key={company}>
            <h3>{company}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Companies;