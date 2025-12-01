import { useState } from "react";
import { Card } from "./component/Card";
import products from "./db/data";
import "./index.css";
import { Nav } from "./Navigation/Nav";
import { Product } from "./Products/Product";
import { Reccomended } from "./Reccomended/Reccomended";
import { Sidebar } from "./Sidebar/Sidebar";

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [query, setQuery] = useState("");

  // ---------- Input Filter ----------
  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  // ---------- Radio / Dropdown Filter ----------
  const handleChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  // ---------- Recommended Button Filter ----------
  const handleClick = (event) => {
    setSelectedCategory(event.target.value);
  };

  // ---------- Filter Logic ----------
  function filteredData(products, selected, query) {
    let filteredProducts = products;

    //  Search filter
    if (query) {
      filteredProducts = filteredProducts.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    //  Radio / Category / Color filter
    if (selected) {
      filteredProducts = filteredProducts.filter(
        ({ category, color, company, newPrice, title }) =>
          category === selected ||
          color === selected ||
          company === selected ||
          newPrice === selected ||
          title === selected
      );
    }

    //  Map to Card components
    return filteredProducts.map(
      ({ img, title, star, reviews, prevPrice, newPrice }) => (
        <Card
          key={Math.random()}
          img={img}
          title={title}
          star={star}
          reviews={reviews}
          prevPrice={prevPrice}
          newPrice={newPrice}
        />
      )
    );
  }

  const result = filteredData(products, selectedCategory, query);

  return (
    <>
      <Sidebar handleChange={handleChange} />
      <Nav query={query} handleInputChange={handleInputChange} />
      <Reccomended handleClick={handleClick} />
      <Product result={result} />
    </>
  );
}

export default App;
