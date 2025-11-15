import React, { useState } from "react";

type MealPlanFormState = {
  weeklyBudget: string;
  caloriesPerDay: string;
  proteinPerDay: string;
  mealsPerDay: string;
  vegetarian: boolean;
  lazyMode: boolean;
};

type MealPlanRequestPayload = {
  weeklyBudget: number;
  caloriesPerDay: number;
  proteinPerDay: number;
  mealsPerDay: number;
  vegetarian: boolean;
  lazyMode: boolean;
};


type MealItem = {
  name: string;
  mealType: string;
  instructions: string;
  calories: number;
  protein: number;
};

type DayPlan = {
  dayNumber: number;
  meals: MealItem[];
};

type GroceryItem = {
  name: string;
  unit: string;
  quantityApprox: number;
  estimatedCost: number;
};

type MealPlanResponse = {
  summary: string;
  week: DayPlan[];
  groceryList: GroceryItem[];
  estimatedTotalCost: number;
};

const API_BASE_URL = "http://localhost:5038";

function App() {
const [form, setForm] = useState<MealPlanFormState>({
  weeklyBudget: "60",
  caloriesPerDay: "2200",
  proteinPerDay: "130",
  mealsPerDay: "3",
  vegetarian: false,
  lazyMode: true,
});


  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<MealPlanResponse | null>(null);

const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
  const target = e.target;

  // checkbox branch
  if (target instanceof HTMLInputElement && target.type === "checkbox") {
    const { name, checked } = target;
    setForm((prev) => ({
      ...prev,
      [name]: checked,
    }));
    return;
  }

  // normal inputs / selects (keep as string)
  const { name, value } = target as HTMLInputElement | HTMLSelectElement;

  setForm((prev) => ({
    ...prev,
    [name]: value,
  }));
};


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPlan(null);

    try {
      const payload: MealPlanRequestPayload = {
  weeklyBudget: form.weeklyBudget === "" ? 0 : Number(form.weeklyBudget),
  caloriesPerDay: form.caloriesPerDay === "" ? 0 : Number(form.caloriesPerDay),
  proteinPerDay: form.proteinPerDay === "" ? 0 : Number(form.proteinPerDay),
  mealsPerDay: form.mealsPerDay === "" ? 0 : Number(form.mealsPerDay),
  vegetarian: form.vegetarian,
  lazyMode: form.lazyMode,
};

const res = await fetch(`${API_BASE_URL}/api/mealplan`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});


      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      const data: MealPlanResponse = await res.json();
      setPlan(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FFF9F0",
        display: "flex",
        justifyContent: "center",
        padding: "1rem",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <header style={{ marginTop: "0.5rem" }}>
  <h1
    style={{
      fontSize: "1.8rem",
      fontWeight: 700,
      marginBottom: "0.4rem",
      color: "#151515",
    }}
  >
    BudgetFuel
  </h1>

  <p
    style={{
      fontSize: "0.95rem",
      color: "#555",
      lineHeight: 1.45,
      maxWidth: "360px",
    }}
  >
    High-protein, affordable, and simple meals for students & anyone on a tight
    budget. Set your week below and we’ll build a plan that fits your wallet.
  </p>
</header>


        {/* MAIN CARD */}
        <main
          style={{
            background: "#ffffff",
            borderRadius: "1.2rem",
            padding: "1rem",
            boxShadow:
              "0 12px 28px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.02)",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
          >
            <div>
              <h2
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  marginBottom: "0.15rem",
                }}
              >
                Your week
              </h2>
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#777",
                }}
              >
                These settings describe how you want to eat this week. You can
                tweak them any time.
              </p>
            </div>

            {/* Row 1: Budget + Meals/day */}
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: 1, minWidth: "48%" }}>
                <label style={labelStyle}>
                  Weekly food budget (CAD)
                  <span style={subLabelStyle}>
                    Rough total you want to spend on groceries.
                  </span>
                </label>
                <input
                  type="number"
                  name="weeklyBudget"
                  value={form.weeklyBudget}
                  onChange={handleChange}
                  min={10}
                  step={1}
                  style={inputStyle}
                />
              </div>

              <div style={{ width: "40%", minWidth: "48%" }}>
                <label style={labelStyle}>
                  Meals per day
                  <span style={subLabelStyle}>
                    How many main meals you want.
                  </span>
                </label>
                <select
                  name="mealsPerDay"
                  value={form.mealsPerDay}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                </select>
              </div>
            </div>

            {/* Row 2: Calories + Protein */}
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: 1, minWidth: "48%" }}>
                <label style={labelStyle}>
                  Calories per day
                  <span style={subLabelStyle}>
                    Total calories you want to aim for daily.
                  </span>
                </label>
                <input
                  type="number"
                  name="caloriesPerDay"
                  value={form.caloriesPerDay}
                  onChange={handleChange}
                  min={1000}
                  step={100}
                  style={inputStyle}
                />
              </div>

              <div style={{ flex: 1, minWidth: "48%" }}>
                <label style={labelStyle}>
                  Protein per day (g)
                  <span style={subLabelStyle}>
                    Approx grams of protein you want per day.
                  </span>
                </label>
                <input
                  type="number"
                  name="proteinPerDay"
                  value={form.proteinPerDay}
                  onChange={handleChange}
                  min={50}
                  step={5}
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Toggles */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "0.75rem",
                flexWrap: "wrap",
                marginTop: "0.25rem",
              }}
            >
              <label style={toggleLabelStyle}>
                <input
                  type="checkbox"
                  name="vegetarian"
                  checked={form.vegetarian}
                  onChange={handleChange}
                  style={{ marginRight: "0.4rem" }}
                />
                Vegetarian-friendly plan
              </label>

              <label style={toggleLabelStyle}>
                <input
                  type="checkbox"
                  name="lazyMode"
                  checked={form.lazyMode}
                  onChange={handleChange}
                  style={{ marginRight: "0.4rem" }}
                />
                Lazy mode (re-use the same meals)
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: "0.5rem",
                padding: "0.85rem",
                borderRadius: "999px",
                border: "none",
                background: loading ? "#86d19f" : "#2ECC71",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.95rem",
                width: "100%",
                boxShadow: "0 8px 16px rgba(46,204,113,0.35)",
                cursor: loading ? "default" : "pointer",
                transition: "transform 0.08s ease, box-shadow 0.08s ease",
              }}
            >
              {loading ? "Cooking your plan..." : "Generate weekly plan"}
            </button>

            {error && (
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#c0392b",
                  marginTop: "0.25rem",
                }}
              >
                {error}
              </p>
            )}
          </form>

          {/* RESULT */}
          {plan && (
            <section
              className="results-scroll"
              style={{
                marginTop: "0.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                maxHeight: "55vh",
                overflowY: "auto",
                paddingRight: "0.25rem",
              }}
            >
              {/* Summary */}
              <div>
                <h2
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    marginBottom: "0.1rem",
                  }}
                >
                  Your weekly plan
                </h2>
                <p style={{ fontSize: "0.8rem", color: "#555" }}>
                  Weekly budget: <strong>${form.weeklyBudget}</strong> •{" "}
                  {form.caloriesPerDay} kcal / {form.proteinPerDay}g protein •{" "}
                  {form.mealsPerDay} meals/day

                </p>
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "#555",
                    marginTop: "0.15rem",
                  }}
                >
                  Estimated total grocery cost:{" "}
                  <strong>${plan.estimatedTotalCost.toFixed(2)}</strong>
                </p>
              </div>

              {/* Days */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {plan.week.map((day) => (
                  <div
                    key={day.dayNumber}
                    style={{
                      borderRadius: "0.9rem",
                      border: "1px solid #eee",
                      padding: "0.7rem 0.75rem",
                      background: "#FBFBFB",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "0.35rem",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          color: "#222",
                        }}
                      >
                        Day {day.dayNumber}
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.3rem",
                      }}
                    >
                      {day.meals.map((meal, idx) => (
                        <div key={idx}>
                          <p
                            style={{
                              fontSize: "0.8rem",
                              fontWeight: 600,
                              color: "#333",
                            }}
                          >
                            {meal.mealType}: {meal.name}
                          </p>
                          <p
                            style={{
                              fontSize: "0.75rem",
                              color: "#666",
                            }}
                          >
                            {meal.instructions}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Grocery list */}
              <div
                style={{
                  marginTop: "0.5rem",
                  borderTop: "1px solid #eee",
                  paddingTop: "0.5rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    marginBottom: "0.25rem",
                  }}
                >
                  Grocery list for this week
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.25rem",
                  }}
                >
                  {plan.groceryList.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "0.8rem",
                        color: "#333",
                      }}
                    >
                      <span>
                        {item.name}{" "}
                        <span style={{ color: "#777" }}>
                          ({item.quantityApprox} {item.unit})
                        </span>
                      </span>
                      <span>${item.estimatedCost.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "50%",
  padding: "0.55rem 0.7rem",
  borderRadius: "0.7rem",
  border: "1px solid #ddd",
  fontSize: "0.9rem",
  outline: "none",
  color: "#222",
  background: "#F8F8F8",
  transition: "border 0.15s ease, box-shadow 0.15s ease",
};

(inputStyle as any)[":focus"] = {
  borderColor: "#2ECC71",
  boxShadow: "0 0 0 3px rgba(46,204,113,0.25)",
};


const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.8rem",
  fontWeight: 600,
  marginBottom: "0.25rem",
  color: "#333",
};

const subLabelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.7rem",
  fontWeight: 400,
  color: "#888",
};

const toggleLabelStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  fontSize: "0.8rem",
  color: "#444",
};

export default App;
