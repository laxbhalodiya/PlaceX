import "./Filter.css";

const Filter = ({ filter, setFilter }) => {

  const filters = [
    "All",
    "Full-Time",
    "Part-Time",
    "Internship",
  ];

  return (
    <section className="filter-section">
      <h2>Filter Jobs</h2>

      <div className="filter-group">
        {filters.map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Filter;