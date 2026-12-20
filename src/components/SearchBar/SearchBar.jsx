const SearchBar = ({ searchText, setSearchText }) => {
  return (
    <div className="max-w-3xl mx-auto my-10 px-5">
      <input
        type="text"
        placeholder="🔍 Search books, authors, categories..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default SearchBar;