import React, { useState, useEffect } from "react";
import "./Home.css";
import axios from "../../../axios";
import User from "../../ui/User";
const Home = () => {
  const [query, setQuery] = useState("");
  //Users fetched from the API
  const [users, setUsers] = useState([]);

  //Loading - Contribution
  const [loading, setLoading] = useState(false);

  //Page
  const [page, setPage] = useState(1);
  //Per page
  const [limit, setLimit] = useState(10);

  const handleQueryInput = (e) => {
    const value = e.target.value;
    setQuery(value);
  };
  const handlePrevPage = () => {
    setPage((page) => {
      if (page === 1) return page;
      else return page - 1;
    });
  };

  const handleNextPage = () => {
    setPage((page) => page + 1);
  };

  const handlePageLimit = (e) => {
    const value = e.target.value;
    setLimit(parseInt(value));
  };


  // - Contributions
  const fetchUsers = async () => {
  try {
    setLoading(true); // Start loading
    const { data } = await axios.get("/search/users?q=" + query, {
      params: {
        page,
        per_page: limit,
      },
    });
    setLoading(false); // Stop loading
    return data?.items;
  } catch (error) {
    console.error(error);
    setLoading(false); // Stop loading on error
    return null;
  }
};



  const handleSearchUsers = async (e) => {
    e.preventDefault();
    if (query) {
      const items = await fetchUsers();
      setUsers(items);
    } else {
      console.log("Your query is empty...");
    }
  };

  // Implement a "Debounced" Search - (Contribution)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query) {
        fetchUsers();
      }
    }, 500); // Wait for 500ms of silence

    return () => clearTimeout(timer); // Cleanup timer if user types again
  }, [query]);

  return (
    <div className="container">
      <div className="search-form">
        <h2>GitHub Search User</h2>
        <form>
          <input value={query} onChange={handleQueryInput} type="text" />
          <button onClick={handleSearchUsers}>Search</button>
        </form>
      </div>
      <div className="search-results">
        <div className="more-options">
          <label>
            <small>Per Page</small>
            <select onChange={handlePageLimit}>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </label>
          <div className="pagination">
            <button onClick={handlePrevPage}>{page}</button>
            <button onClick={handleNextPage}>{page + 1}</button>
          </div>
        </div>

        {/* --- NEW LOGIC START --- */}
        {loading ? (
          <h2>Loading users...</h2>
        ) : users.length === 0 && query !== "" ? (
          <h2>No users found for "{query}"</h2>
        ) : users.length > 0 ? (
          users.map((user) => {
            return <User user={user} key={user.id} />;
          })
        ) : (
          <h2>There is nothing to display...</h2>
        )}
        {/* --- NEW LOGIC END --- */}

        {users ? (
          users.map((user) => {
            return <User user={user} key={user.id} />;
          })
        ) : (
          <h2>There is nothing to display...</h2>
        )}
      </div>
    </div>
  );
};

export default Home;
