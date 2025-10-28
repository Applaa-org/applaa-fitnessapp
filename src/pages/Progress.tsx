import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress as ProgressComponent } from '@/components/ui/progress';
import { TrendingUp, Calendar, Flame, Target, Award } from 'lucide-react';

const Progress = () => {
  const weeklyStats = [
    { day: 'Mon', calories: 250, exercises: 5 },
    { day: 'Tue', calories: 180, exercises: 3 },
    { day: 'Wed', calories: 320, exercises: 7 },
    { day: 'Thu', calories: 0, exercises: 0 },
    { day: 'Fri', calories: 280, exercises: 6 },
    { day: 'Sat', calories: 400, exercises: 8 },
    { day: 'Sun', calories: 150, exercises: 4 }
  ];

  const achievements = [
    { id: 1, name: 'First Workout', description: 'Complete your first workout', earned: true, icon: '🎯' },
    { id: 2, name: 'Week Warrior', description: 'Work out 7 days in a row', earned: true, icon: '🔥' },
    { id: 3, name: 'Calorie Crusher', description: 'Burn 1000 calories in a week', earned: false, icon: '💪' },
    { id: 4, name: 'Exercise Expert', description: 'Try 20 different exercises', earned: false, icon: '🏆' }
  ];

  const goals = [
    { id: 1, name: 'Weekly Workouts', current: 5, target: 6, unit: 'sessions' },
    { id: 2, name: 'Monthly Calories', current: 2800, target: 3000, unit: 'cal' },
    { id: 3, name: 'Exercise Variety', current: 12, target: 15, unit: 'types' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Progress</h1>
          <p className="text-xl text-gray-600">Track your fitness journey and celebrate achievements</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Workouts</p>
                  <p className="text-3xl font-bold text-gray-900">47</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Calories Burned</p>
                  <p className="text-3xl font-bold text-gray-900">12,450</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Flame className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Current Streak</p>
                  <p className="text-3xl font-bold text-gray-900">7 days</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Time</p>
                  <p className="text-3xl font-bold text-gray-900">23.5h</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Weekly Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Your workout performance this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weeklyStats.map((day) => (
                  <div key={day.day} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="w-12 text-sm font-medium">{day.day}</span>
                      <div className="flex-1">
                        <ProgressComponent 
                          value={day.calories / 400 * 100} 
                          className="h-2"
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{day.calories} cal</p>
                      <p className="text-xs text-gray-500">{day.exercises} exercises</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Goals */}
          <Card>
            <CardHeader>
              <CardTitle>Current Goals</CardTitle>
              <CardDescription>Track your progress towards your fitness goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {goals.map((goal) => {
                  const progress = (goal.current / goal.target) * 100;
                  return (
                    <div key={goal.id}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{goal.name}</span>
                        <span className="text-sm text-gray-600">
                          {goal.current}/{goal.target} {goal.unit}
                        </span>
                      </div>
                      <ProgressComponent value={progress} className="h-2" />
                      <p className="text-xs text-gray-500 mt-1">
                        {Math.round(progress)}% complete
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>Milestones you've unlocked</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div 
                    key={achievement.id}
                    className={`p-4 rounded-lg border ${
                      achievement.earned 
                        ? 'border-yellow-500 bg-yellow-50' 
                        : 'border-gray-200 bg-gray-50 opacity-50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{achievement.icon}</div>
                    <h3 className="font-semibold text-sm">{achievement.name}</h3>
                    <p className="text-xs text-gray-600">{achievement.description}</p>
                    {achievement.earned && (
                      <Badge variant="secondary" className="mt-2 text-xs">
                        <Award className="mr-1 h-3 w-3" />
                        Earned
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest workout sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Full Body Beginner</p>
                    <p className="text-sm text-gray-600">2 days ago</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">320 cal</p>
                    <p className="text-sm text-gray-600">30 min</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Cardio Blast</p>
                    <p className="text-sm text-gray-600">4 days ago</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">450 cal</p>
                    <p className="text-sm text-gray-600">20 min</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Strength Builder</p>
                    <p className="text-sm text-gray-600">6 days ago</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">280 cal</p>
                    <p className="text-sm text-gray-600">45 min</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Progress;