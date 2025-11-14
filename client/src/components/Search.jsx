function Search({ onSearch }) {
  return (
    <form onSubmit={e => {
      e.preventDefault();
      const query = e.target.search.value.trim();
      if(onSearch) onSearch(query);
    }} className="flex flex-col sm:flex-row items-center justify-center gap-4 my-8 px-4">
      <input
        type="text"
        name="search"
        placeholder="Search news..."
        className="w-full sm:w-96 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white transition"
      />
      <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md transition">Search</button>
    </form>
  );
}

export default Search;
