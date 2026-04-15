export default function MealCard({ meal, onAdd, selectedMeals = [] }) {
  const isInCart = selectedMeals.some((m) => m.id === meal.id);

  return (
    <div className={`meal-card ${!meal.isAvailable ? "sold-out" : ""}`}>
      
      <div
        className={`status-tag ${
          meal.isAvailable ? "available-tag" : "unavailable-tag"
        }`}
      >
        {meal.isAvailable ? "Available" : "Sold Out"}
      </div>

      <div className="meal-content">
        <h3>{meal.name}</h3>
        <p className="price">₹{meal.price}</p>
      </div>

      {!isInCart && (
        <button
          className={`add-btn full-width ${
            !meal.isAvailable ? "disabled-btn" : ""
          }`}
          onClick={() => meal.isAvailable && onAdd(meal)}
          disabled={!meal.isAvailable}
        >
          {meal.isAvailable ? "Add" : "Sold Out"}
        </button>
      )}
    </div>
  );
}