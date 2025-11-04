import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Header() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    axios.get("https://dummyjson.com/recipes")
      .then(res => setRecipes(res.data.recipes))
      .catch(err => console.log("Error:", err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Recipes</h1>
      <div className="grid grid-cols-3 gap-5">
        {recipes.map(item => (
          <Link
            key={item.id}
            to={`/product/${item.id}`}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 block"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-44 object-cover rounded-md mb-3"
            />
            <h2 className="font-semibold text-lg">{item.name}</h2>
            <p className="text-sm text-gray-600">{item.cuisine}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Header;
