import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ProductDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios.get(`https://dummyjson.com/recipes/${id}`)
      .then(res => setRecipe(res.data))
      .catch(err => console.log("Error:", err));
  }, [id]);

  if (!recipe) {
    return <div className="text-center text-gray-500 mt-10">Loading...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <Link to="/" className="text-blue-500 hover:underline inline-block mb-4">
        Back
      </Link>
      <img
        src={recipe.image}
        alt={recipe.name}
        className="w-full h-64 object-cover rounded-md mb-4"
      />
      <h1 className="text-2xl font-bold mb-2">{recipe.name}</h1>
      <p className="text-gray-700 mb-2"><strong>Cuisine:</strong> {recipe.cuisine}</p>
      <p className="text-gray-700 mb-4">{recipe.instructions}</p>

      <div>
        <h3 className="font-semibold mb-1">Ingredients:</h3>
        <ul className="list-disc list-inside text-gray-700">
          {recipe.ingredients?.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ProductDetail;
