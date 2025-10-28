import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Play, Pause, RotateCcw, CheckCircle, Clock, Flame } from 'lucide-react';
import { workouts, exercises } from '../data/exercises';

interface WorkoutDetailProps {
  id: number;
}

const WorkoutDetail = ({ id }: WorkoutDetailProps) => {
  const workout = workouts.find(w => w.id === id);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  if (!workout) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Workout Not Found</h1>
          <Button variant="outline" asChild>
            <Link to="/workouts">Back to Workouts</Link>
          </Button>
        </div>
      </div>
    );
  }

  const workoutExercises = workout.exercises.map(id => exercises.find(e => e.id === id)).filter(Boolean);
  const currentExercise = workoutExercises[currentExerciseIndex];
  const progress = ((currentExerciseIndex + 1) / workoutExercises.length) * 100;

  const handleNext = () => {
    if (currentExerciseIndex < workoutExercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCompletedExercises([...completedExercises, currentExercise!.id]);
    } else {
      // Workout completed
      setCompletedExercises([...completedExercises, currentExercise!.id]);
      setIsPlaying(false);
    }
  };

  const handlePrevious = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
    }
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const resetWorkout = () => {
    setCurrentExerciseIndex(0);
    setIsPlaying(false);
    setCompletedExercises([]);
  };

  const isWorkoutComplete = completedExercises.length === workoutExercises.length;

  if (isWorkoutComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Workout Complete!</CardTitle>
            <CardDescription>
              Great job! You've completed {workout.name}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">
                {workoutExercises.reduce((sum, ex) => sum + (ex?.calories || 0), 0)} calories
              </p>
              <p className="text-gray-600">burned</p>
            </div>
            <div className="space-y-2">
              <Button className="w-full" onClick={resetWorkout}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Repeat Workout
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/workouts">Choose Another Workout</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Button variant="ghost" asChild>
            <Link to="/workouts">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Workouts
            </Link>
          </Button>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">{workout.name}</h1>
            <p className="text-gray-600">Exercise {currentExerciseIndex + 1} of {workoutExercises.length}</p>
          </div>
          <Button variant="outline" onClick={resetWorkout}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Exercise Display */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="aspect-video bg-gray-200 rounded-lg mb-6 overflow-hidden">
                  <img 
                    src={currentExercise?.image} 
                    alt={currentExercise?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle className="text-3xl">{currentExercise?.name}</CardTitle>
                <div className="flex gap-2">
                  <Badge variant={currentExercise?.difficulty === 'beginner' ? 'default' : currentExercise?.difficulty === 'intermediate' ? 'secondary' : 'destructive'}>
                    {currentExercise?.difficulty}
                  </Badge>
                  <Badge variant="outline">
                    {currentExercise?.muscleGroups.join(', ')}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Instructions */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Instructions</h3>
                    <ol className="space-y-3">
                      {currentExercise?.instructions.map((instruction, index) => (
                        <li key={index} className="flex">
                          <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold mr-3">
                            {index + 1}
                          </span>
                          <span className="text-gray-700">{instruction}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Timer/Counter */}
                  <div className="bg-gray-100 rounded-lg p-8 text-center">
                    <div className="text-6xl font-bold text-gray-900 mb-4">
                      {isPlaying ? '00:30' : '00:00'}
                    </div>
                    <p className="text-gray-600 mb-4">
                      {currentExercise?.duration || `${currentExercise?.reps} reps`}
                    </p>
                    <div className="flex justify-center gap-4">
                      <Button 
                        size="lg" 
                        onClick={togglePlayPause}
                        className="w-24 h-24 rounded-full"
                      >
                        {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                      </Button>
                    </div>
                  </div>
                </div>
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
                  <span className="font-semibold">{currentExercise?.duration || currentExercise?.reps}</span>
                </div>
                {currentExercise?.sets && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Sets</span>
                    <span className="font-semibold">{currentExercise.sets}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Flame className="mr-2 h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Calories</span>
                  </div>
                  <span className="font-semibold">{currentExercise?.calories} cal</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Equipment</span>
                  <span className="font-semibold text-right">{currentExercise?.equipment.join(', ')}</span>
                </div>
              </CardContent>
            </Card>

            {/* Exercise List */}
            <Card>
              <CardHeader>
                <CardTitle>Exercise List</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {workoutExercises.map((exercise, index) => (
                    <div 
                      key={exercise?.id}
                      className={`p-3 rounded-lg border ${
                        index === currentExerciseIndex 
                          ? 'border-blue-500 bg-blue-50' 
                          : completedExercises.includes(exercise!.id)
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{exercise?.name}</span>
                        {completedExercises.includes(exercise!.id) && (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full" 
                onClick={handlePrevious}
                disabled={currentExerciseIndex === 0}
              >
                Previous Exercise
              </Button>
              <Button 
                className="w-full" 
                onClick={handleNext}
              >
                {currentExerciseIndex === workoutExercises.length - 1 ? 'Complete Workout' : 'Next Exercise'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutDetail;