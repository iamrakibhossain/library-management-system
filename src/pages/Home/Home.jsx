import { useState } from "react";

import Hero from "../../components/Hero/Hero";
import SearchBar from "../../components/SearchBar/SearchBar";
import Categories from "../../components/Categories/Categories";
import FeaturedBooks from "../../components/FeaturedBooks/FeaturedBooks";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");

  return (
    <>
      <Hero />

      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
      />

      <Categories
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <FeaturedBooks
        selectedCategory={selectedCategory}
        searchText={searchText}
      />
    </>
  );
};

export default Home;