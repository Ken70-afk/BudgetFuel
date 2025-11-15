# BudgetFuel

BudgetFuel is a simple smart meal-planning app that generates weekly high-protein, affordable meal plans based on your budget and dietary preferences.

Designed for students, newcomers, and anyone trying to eat healthy without overspending.

---

## Features

- Choose weekly grocery budget, protein target, and meals per day
- Auto-generated 7-day meal plan
- Grocery list with approximate cost
- Vegetarian toggle
- Lazy-mode (repeat meals)
- Mobile-friendly UI
- Fast .NET API backend + React frontend

---

## Tech Stack

| Layer     | Tech |
|-----------|------|
| Frontend  | React + TypeScript + Vite |
| Backend   | .NET 8 Minimal API |
| Styling   | Inline CSS + system fonts |
| Hosting   | *(TBD)* |

---

## Run Locally

### Backend
```sh
cd BudgetFuel.Api
dotnet run

### Frontend
cd BudgetFuel.Web
npm install
npm run dev

BudgetFuel/
 ├─ BudgetFuel.Api       # ASP.NET backend
 └─ BudgetFuel.Web       # React frontend

Contributing

PRs welcome!
If you're adding a feature, please open an issue first.


Contact

Built by Abhinav Ranjith (Ken70)
GitHub: https://github.com/Ken70-afk
