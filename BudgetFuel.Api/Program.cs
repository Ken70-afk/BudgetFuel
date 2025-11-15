using BudgetFuel.Api;

var builder = WebApplication.CreateBuilder(args);

// ✅ Allow requests from your React app (http://localhost:5173)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin();
        policy.AllowAnyHeader();
        policy.AllowAnyMethod();
    });
});

var app = builder.Build();

// use the CORS policy
app.UseCors("AllowAll");

// simple health check
app.MapGet("/ping", () => Results.Ok(new { message = "BudgetFuel API is alive" }));

// main endpoint
app.MapPost("/api/mealplan", (MealPlanRequest request) =>
{
    var week = new List<DayPlan>();

    for (int day = 1; day <= 7; day++)
    {
        var meals = new List<MealItem>
        {
            new(
                Name: request.Vegetarian ? "Oats + Peanut Butter" : "Eggs + Toast",
                MealType: "Breakfast",
                Instructions: "Fast 5–10 min prep.",
                Calories: request.CaloriesPerDay / request.MealsPerDay,
                Protein: request.ProteinPerDay / request.MealsPerDay
            ),
            new(
                Name: request.Vegetarian ? "Chickpea Bowl" : "Chicken Rice Bowl",
                MealType: "Lunch",
                Instructions: "Cook rice in bulk.",
                Calories: request.CaloriesPerDay / request.MealsPerDay,
                Protein: request.ProteinPerDay / request.MealsPerDay
            ),
            new(
                Name: request.Vegetarian ? "Lentil Curry" : "Ground Beef Curry",
                MealType: "Dinner",
                Instructions: "Meal prep 2–3 servings.",
                Calories: request.CaloriesPerDay / request.MealsPerDay,
                Protein: request.ProteinPerDay / request.MealsPerDay
            )
        };

        week.Add(new DayPlan(day, meals));
    }

    var groceries = new List<GroceryItem>
    {
        new("Rice", "kg", 2m, 6.50m),
        new(request.Vegetarian ? "Lentils/Chickpeas" : "Chicken/Beef", "kg", 1.5m, 12.00m),
        new("Eggs", "dozen", 2m, 7.00m),
        new("Oats", "kg", 1m, 4.00m),
        new("Frozen Veggies", "bag", 2m, 6.00m),
        new("Oil & Spices", "misc", 1m, 5.00m),
    };

    var response = new MealPlanResponse(
        Summary: $"Weekly budget: ${request.WeeklyBudget}",
        Week: week,
        GroceryList: groceries,
        EstimatedTotalCost: groceries.Sum(g => g.EstimatedCost)
    );

    return Results.Ok(response);
});

app.Run();
