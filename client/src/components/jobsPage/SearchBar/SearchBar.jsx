import "./SearchBar.css";

const SearchBar = ({ search, setSearch }) => {
  return (
    <section className="search-section">
      <div className="search-content">
        <h1>Find Your Dream Job</h1>

        <p>
          Search thousands of verified jobs from top companies.
        </p>

        <div className="search-box">
          <input
                type="text"
                placeholder="Search jobs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

          <button>Search</button>
        </div>
      </div>
    </section>
  );
};

export default SearchBar;