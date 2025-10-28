import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Mail, Calendar, Target, Award, Settings } from 'lucide-react';

const Profile = () => {
  const userProfile = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    joinDate: "January 15, 2024",
    level: "Intermediate",
    height: "5'10\"",
    weight: "165 lbs",
    goal: "Build Muscle",
    workoutsCompleted: 47,
    totalCalories: 12450,
    currentStreak: 7
  };

  const personalRecords = [
    { exercise: "Push-ups", record: "25 reps", date: "2 days ago" },
    { exercise: "Running", record: "5K in 24 min", date: "1 week ago" },
    { exercise: "Plank", record: "2:30", date: "2 weeks ago" },
    { exercise: "Squats", record: "50 reps", date: "3 weeks ago" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Profile</h1>
          <p className="text-xl text-gray-600">Manage your account and track your fitness journey</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="mr-2 h-5 w-5" />
                  Personal Information
                </CardTitle>
                <CardDescription>Update your personal details and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue={userProfile.name} />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue={userProfile.email} />
                  </div>
                  <div>
                    <Label htmlFor="height">Height</Label>
                    <Input id="height" defaultValue={userProfile.height} />
                  </div>
                  <div>
                    <Label htmlFor="weight">Weight</Label>
                    <Input id="weight" defaultValue={userProfile.weight} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="goal">Fitness Goal</Label>
                  <Input id="goal" defaultValue={userProfile.goal} />
                </div>
                <Button>Save Changes</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="mr-2 h-5 w-5" />
                  Personal Records
                </CardTitle>
                <CardDescription>Your best performances and achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {personalRecords.map((record, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium">{record.exercise}</h4>
                        <p className="text-sm text-gray-600">{record.date}</p>
                      </div>
                      <Badge variant="secondary">{record.record}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Summary */}
            <Card>
              <CardHeader>
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">
                      {userProfile.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <CardTitle>{userProfile.name}</CardTitle>
                  <CardDescription>{userProfile.email}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Member Since</span>
                  </div>
                  <span className="text-sm font-medium">{userProfile.joinDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Target className="mr-2 h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Fitness Level</span>
                  </div>
                  <Badge variant="secondary">{userProfile.level}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Stats Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Stats Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">{userProfile.workoutsCompleted}</p>
                  <p className="text-sm text-gray-600">Workouts Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">{userProfile.totalCalories.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Total Calories Burned</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">{userProfile.currentStreak}</p>
                  <p className="text-sm text-gray-600">Day Streak</p>
                </div>
              </CardContent>
            </Card>

            {/* Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="mr-2 h-5 w-5" />
                  Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="mr-2 h-4 w-4" />
                  Email Preferences
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Target className="mr-2 h-4 w-4" />
                  Workout Reminders
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <User className="mr-2 h-4 w-4" />
                  Privacy Settings
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="mr-2 h-4 w-4" />
                  Account Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;