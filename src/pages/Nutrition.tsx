import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Plus, Apple, Coffee, Salad, Pizza } from 'lucide-react';

const Nutrition = () => {
  const todaysMeals = [
    {
      id: 1,
      name: "Oatmeal with Berries",
      type: "breakfast",
      calories: 320,
      protein: 12,
      carbs: 45,
      fat: 8,
      time: "7:30 AM"
    },
    {
      id: 2,
      name: "Grilled Chicken Salad",
      type: "lunch",
      calories: 450,
      protein: 35,
      carbs: 20,
      fat: 15,
      time: "12:30 PM"
    },
    {
      id: 3,
      name: "Protein Shake",
      type: "snack",
      calories: 180,
      protein: 25,
      carbs: 10,
      fat: 3,
      time: "3:00 PM"
    }
  ];

  const dailyGoals = {
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 65
  };

  const currentIntake = todaysMeals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fat: acc.fat + meal.fat
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const mealIcons = {
    breakfast: <Coffee className="h-5 w-5" />,
    lunch: <Salad className="h-5 w-5" />,
    dinner: <Pizza className="h-5 w-5" />,
    snack: <Apple className="h-5 w-5" />
  };

  const mealSuggestions = [
    { name: "Greek Yogurt Parfait", calories: 250, protein: 20 },
    { name: "Quinoa Bowl", calories: 380, protein: 15 },
    { name: "Salmon with Vegetables", calories: 420, protein: 35 },
    { name: "Egg White Omelette", calories: 200, protein: 25 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Nutrition</h1>
            <p className="text-xl text-gray-600">Track your meals and maintain a balanced diet</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Meal
          </Button>
        </div>

        {/* Daily Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600">Calories</span>
                <span className="text-lg font-bold">
                  {currentIntake.calories} / {dailyGoals.calories}
                </span>
              </div>
              <Progress value={(currentIntake.calories / dailyGoals.calories) * 100} className="h-2" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600">Protein</span>
                <span className="text-lg font-bold">
                  {currentIntake.protein}g / {dailyGoals.protein}g
                </span>
              </div>
              <Progress value={(currentIntake.protein / dailyGoals.protein) * 100} className="h-2" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600">Carbs</span>
                <span className="text-lg font-bold">
                  {currentIntake.carbs}g / {dailyGoals.carbs}g
                </span>
              </div>
              <Progress value={(currentIntake.carbs / dailyGoals.carbs) * 100} className="h-2" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600">Fat</span>
                <span className="text-lg font-bold">
                  {currentIntake.fat}g / {dailyGoals.fat}g
                </span>
              </div>
              <Progress value={(currentIntake.fat / dailyGoals.fat) * 100} className="h-2" />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Meals */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Today's Meals</CardTitle>
                <CardDescription>Track your daily food intake</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todaysMeals.map((meal) => (
                    <div key={meal.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          {mealIcons[meal.type as keyof typeof mealIcons]}
                        </div>
                        <div>
                          <h3 className="font-medium">{meal.name}</h3>
                          <p className="text-sm text-gray-600">{meal.time} • {meal.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{meal.calories} cal</p>
                        <p className="text-xs text-gray-600">
                          P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fat}g
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Another Meal
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Meal Suggestions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Meal Suggestions</CardTitle>
                <CardDescription>Healthy options for your next meal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mealSuggestions.map((meal, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-sm">{meal.name}</h4>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs text-gray-600">{meal.calories} cal</span>
                        <Badge variant="secondary" className="text-xs">
                          {meal.protein}g protein
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Water Intake */}
            <Card>
              <CardHeader>
                <CardTitle>Water Intake</CardTitle>
                <CardDescription>Stay hydrated throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">6 / 8</div>
                  <p className="text-gray-600 mb-4">glasses of water</p>
                  <Progress value={75} className="h-2 mb-4" />
                  <Button variant="outline" className="w-full">
                    Add Glass
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;