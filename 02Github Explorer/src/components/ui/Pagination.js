// The pagination logic is currently 
// hardcoded inside Home.js. Moving it to a separate 
// component makes your code cleaner and easier to maintain.

import React from 'react';

const Pagination = ({ page, handlePrevPage, handleNextPage }) => {
  return (
    <div className="pagination">
      {/* Disable the button if on the first page */}
      <button onClick={handlePrevPage} disabled={page === 1}>
        {page === 1 ? 'Start' : page}
      </button>
      <button onClick={handleNextPage}>{page + 1}</button>
    </div>
  );
};

export default Pagination;