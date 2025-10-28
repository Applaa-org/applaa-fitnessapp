import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play, Clock, Target, Plus } from 'lucide-react';
import { workouts, exercises } from '../data/exercises';

const Workouts = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Workout Plans</h1>
            <p className="text-xl text-gray-600">Choose from pre-designed workouts or create your own</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Workout
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((workout) => {
            const workoutExercises = workout.exercises.map(id => exercises.find(e => e.id === id)).filter(Boolean);
            const totalCalories = workoutExercises.reduce((sum, ex) => sum + (ex?.calories || 0), 0);
            
            return (
              <Card key={workout.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4 flex items-center justify-center">
                    <Play className="h-16 w-16 text-white" />
                  </div>
                  <CardTitle className="flex items-center justify-between">
                    {workout.name}
                    <Badge variant={workout.difficulty === 'beginner' ? 'default' : workout.difficulty === 'intermediate' ? 'secondary' : 'destructive'}>
                      {workout.difficulty}
                    </Badge>
                  </CardTitle>
                  <CardDescription>{workout.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center">
                        <Clock className="mr-2 h-4 w-4 text-gray-500" />
                        <span className="text-gray-600">Duration</span>
                      </div>
                      <span className="font-semibold">{workout.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center">
                        <Target className="mr-2 h-4 w-4 text-gray-500" />
                        <span className="text-gray-600">Exercises</span>
                      </div>
                      <span className="font-semibold">{workout.exercises.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center">
                        <Play className="mr-2 h-4 w-4 text-gray-500" />
                        <span className="text-gray-600">Est. Calories</span>
                      </div>
                      <span className="font-semibold">{totalCalories} cal</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Button className="w-full" asChild>
                      <Link to="/workouts/$id" params={{ id: workout.id.toString() }}>
                        Start Workout
                      </Link>
                    </Button>
                    <Button variant="outline" className="w-full">
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Workouts;