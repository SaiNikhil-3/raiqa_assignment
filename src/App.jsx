import { useState, useEffect } from "react";
import { meals as mealsData } from "./data/meals";
import MealCard from "./components/Mealcard";
import SelectedMeals from "./components/Selectedmeals";
import "./App.css";

function App() {
  const [showAvailableOnly, setShowAvailableOnly] = useState(true);
  const [selectedMeals, setSelectedMeals] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("meals");
    if (saved) setSelectedMeals(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("meals", JSON.stringify(selectedMeals));
  }, [selectedMeals]);

  // Filter
  const filteredMeals = mealsData.filter((meal) =>
    showAvailableOnly ? meal.isAvailable : true
  );

  // Sort
  const sortedMeals = [...filteredMeals].sort((a, b) =>
    sortOrder === "asc" ? a.price - b.price : b.price - a.price
  );

  // Add / Increase quantity
  const addMeal = (meal) => {
    const exists = selectedMeals.find((m) => m.id === meal.id);

    if (exists) {
      setSelectedMeals((prev) =>
        prev.map((m) =>
          m.id === meal.id ? { ...m, quantity: m.quantity + 1 } : m
        )
      );
    } else {
      setSelectedMeals([...selectedMeals, { ...meal, quantity: 1 }]);
    }
  };

  // Increase
  const increaseQty = (id) => {
    setSelectedMeals((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, quantity: m.quantity + 1 } : m
      )
    );
  };

  // Decrease
  const decreaseQty = (id) => {
    setSelectedMeals((prev) =>
      prev
        .map((m) =>
          m.id === id ? { ...m, quantity: m.quantity - 1 } : m
        )
        .filter((m) => m.quantity > 0)
    );
  };

  // Remove
  const removeMeal = (id) => {
    setSelectedMeals((prev) => prev.filter((m) => m.id !== id));
  };

  // Total
  const total = selectedMeals.reduce(
    (sum, m) => sum + m.price * m.quantity,
    0
  );

  return (
    <div className="container">
      <h1 className="title"> Home Chef Meals</h1>

      {/* Controls */}
      <div className="controls">
        <button onClick={() => setShowAvailableOnly(!showAvailableOnly)}>
          {showAvailableOnly ? "Show All Meals" : "Show Available"}
        </button>

       <button
  onClick={() =>
    setSortOrder(sortOrder === "asc" ? "desc" : "asc")
  }
>
  {sortOrder === "asc"
    ? "Price: Low → High"
    : "Price: High → Low"}
</button>
      </div>

      {/* Layout */}
      <div className="layout">
        {/* Meals */}
        <div className="meals">
  {sortedMeals.length === 0 ? (
    <p className="no-meals">No meals available right now 😔</p>
  ) : (
    sortedMeals.map((meal) => (
      <MealCard
  key={meal.id}
  meal={meal}
  onAdd={addMeal}
  selectedMeals={selectedMeals}
/>
    ))
  )}
</div>

        {/* Cart */}
        <div className="cart">
          <SelectedMeals
            meals={selectedMeals}
            total={total}
            reset={() => setSelectedMeals([])}
            increaseQty={increaseQty}
            decreaseQty={decreaseQty}
            removeMeal={removeMeal}
          />
        </div>
      </div>
    </div>
  );
}

export default App;