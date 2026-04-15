export default function SelectedMeals({
  meals,
  total,
  reset,
  increaseQty,
  decreaseQty,
  removeMeal
}) {
  // ✅ Safe logic (handles invalid/empty cases)
  const validMeals = meals.filter(
    (m) => typeof m.price === "number" && m.price > 0
  );

  const prices = validMeals.map((m) => m.price);

  const maxPrice = prices.length ? Math.max(...prices) : null;
  const minPrice = prices.length ? Math.min(...prices) : null;

  return (
    <div className="cart-box">
      <h2> Your Cart</h2>

      {meals.length === 0 ? (
  <p className="empty-cart">No meals selected</p>
) : (
        <>
          {meals.map((meal) => {
            const isExpensive = meal.price === maxPrice;
            const isCheap = meal.price === minPrice;

            return (
              <div
                key={meal.id}
                className={`cart-item ${
                  isExpensive ? "expensive" : isCheap ? "cheap" : ""
                }`}
              >
                <div>
                  <strong>{meal.name}</strong>
                  <p>₹{meal.price}</p>

                  {/* Labels */}
                  {isExpensive && (
                    <span className="tag expensive-tag">
                       Expensive
                    </span>
                  )}<br></br>
                  {isCheap && (
                    <span className="tag cheap-tag">
                       Cheapest
                    </span>
                  )}
                </div>

                <div className="qty-controls">
                  <button onClick={() => decreaseQty(meal.id)}>-</button>
                  <span>{meal.quantity}</span>
                  <button onClick={() => increaseQty(meal.id)}>+</button>
                </div>

                <button
                  className="remove"
                  onClick={() => removeMeal(meal.id)}
                >
                  Remove
                </button>
              </div>
            );
          })}

          <h3>Total: ₹{total}</h3>

          <button onClick={reset} className="reset">
            Reset
          </button>
        </>
      )}
    </div>
  );
}