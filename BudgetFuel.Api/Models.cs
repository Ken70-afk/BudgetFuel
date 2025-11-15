namespace BudgetFuel.Api;

public record MealPlanRequest(
    decimal WeeklyBudget,
    int CaloriesPerDay,
    int ProteinPerDay,
    int MealsPerDay,
    bool Vegetarian,
    bool LazyMode
);

public record MealItem(
    string Name,
    string MealType,
    string Instructions,
    int Calories,
    int Protein
);

public record DayPlan(
    int DayNumber,
    List<MealItem> Meals
);

public record GroceryItem(
    string Name,
    string Unit,
    decimal QuantityApprox,
    decimal EstimatedCost
);

public record MealPlanResponse(
    string Summary,
    List<DayPlan> Week,
    List<GroceryItem> GroceryList,
    decimal EstimatedTotalCost
);
