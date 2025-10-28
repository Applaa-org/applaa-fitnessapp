import * as React from 'react'
import { 
  createRouter, 
  RouterProvider, 
  createRootRoute, 
  createRoute as createTanStackRoute, 
  Outlet,
  useParams
} from '@tanstack/react-router'
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Header from "./components/Header";
import Index from "./pages/Index";
import Exercises from "./pages/Exercises";
import ExerciseDetail from "./pages/ExerciseDetail";
import Workouts from "./pages/Workouts";
import WorkoutDetail from "./pages/WorkoutDetail";
import Progress from "./pages/Progress";
import Nutrition from "./pages/Nutrition";
import Profile from "./pages/Profile";

const queryClient = new QueryClient();

// Create root route
const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Header />
        <Toaster />
        <Sonner />
        <Outlet />
      </TooltipProvider>
    </QueryClientProvider>
  ),
})

// Create index route
const indexRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Index,
})

// Create exercises routes
const exercisesRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/exercises',
  component: Exercises,
})

const exerciseDetailRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/exercises/$id',
  component: () => {
    const { id } = useParams({ from: '/exercises/$id' });
    return <ExerciseDetail id={Number(id)} />;
  },
})

// Create workouts routes
const workoutsRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/workouts',
  component: Workouts,
})

const workoutDetailRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/workouts/$id',
  component: () => {
    const { id } = useParams({ from: '/workouts/$id' });
    return <WorkoutDetail id={Number(id)} />;
  },
})

// Create other routes
const progressRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/progress',
  component: Progress,
})

const nutritionRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/nutrition',
  component: Nutrition,
})

const profileRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: Profile,
})

// Create route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  exercisesRoute,
  exerciseDetailRoute,
  workoutsRoute,
  workoutDetailRoute,
  progressRoute,
  nutritionRoute,
  profileRoute,
])

// Create router with proper TypeScript configuration
const router = createRouter({ 
  routeTree,
  defaultPreload: 'intent' as const,
  defaultPreloadStaleTime: 0,
})

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const App = () => <RouterProvider router={router} />

export default App;