import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, Flame, Target, Info } from 'lucide-react';
import { exercises, categories } from '../data/exercises';

interface ExerciseDetailProps {
  id: number;
}

const ExerciseDetail = ({ id }: ExerciseDetailProps) => {
  const exercise = exercises.find(e => e.id === id);

  if (!exercise) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Exercise Not Found</h1>
          <Button variant="outline" asChild>
            <Link to="/exercises">Back to Exercises</Link>
          </Button>
        </div>
      </div>
    );
  }

  const category = categories.find(c => c.id === exercise.category);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link to="/exercises">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Exercises
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="aspect-video bg-gray-200 rounded-lg mb-6 overflow-hidden">
                  <img 
                    src={exercise.image} 
                    alt={exercise.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-3xl">{exercise.name}</CardTitle>
                  <div className="flex gap-2">
                    <Badge variant={exercise.difficulty === 'beginner' ? 'default' : exercise.difficulty === 'intermediate' ? 'secondary' : 'destructive'}>
                      {exercise.difficulty}
                    </Badge>
                    <Badge variant="outline">
                      {category?.icon} {category?.name}
                    </Badge>
                  </div>
                </div>
                <CardDescription className="text-lg">
                  Targets: {exercise.muscleGroups.join(', ')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Instructions */}
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <Target className="mr-2 h-5 w-5" />
                    Instructions
                  </h3>
                  <ol className="space-y-3">
                    {exercise.instructions.map((instruction, index) => (
                      <li key={index} className="flex">
                        <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold mr-3">
                          {index + 1}
                        </span>
                        <span className="text-gray-700">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Tips */}
                {exercise.tips.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                      <Info className="mr-2 h-5 w-5" />
                      Pro Tips
                    </h3>
                    <ul className="space-y-2">
                      {exercise.tips.map((tip, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-2">•</span>
                          <span className="text-gray-700">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Exercise Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Exercise Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="mr-2 h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Duration/Reps</span>
                  </div>
                  <span className="font-semibold">{exercise.duration || exercise.reps}</span>
                </div>
                {exercise.sets && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Sets</span>
                    <span className="font-semibold">{exercise.sets}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Flame className="mr-2 h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Calories</span>
                  </div>
                  <span className="font-semibold">{exercise.calories} cal</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Equipment</span>
                  <span className="font-semibold text-right">{exercise.equipment.join(', ')}</span>
                </div>
              </CardContent>
            </Card>

            {/* Muscle Groups */}
            <Card>
              <CardHeader>
                <CardTitle>Muscle Groups</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {exercise.muscleGroups.map((muscle) => (
                    <Badge key={muscle} variant="secondary">
                      {muscle}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <Button className="w-full">
                    Add to Workout
                  </Button>
                  <Button variant="outline" className="w-full">
                    Start Timer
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

export default ExerciseDetail;