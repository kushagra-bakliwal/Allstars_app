import React, { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Progress } from './components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { motion } from 'motion/react';
import { 
  Home, 
  Trophy, 
  MessageCircle, 
  User, 
  Play, 
  Timer, 
  Activity,
  Target,
  Star,
  Medal,
  Camera,
  Send,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Award,
  Users,
  TrendingUp,
  Zap,
  ArrowRight,
  ChevronRight,
  Settings,
  Bell,
  Search,
  Filter,
  Upload,
  Check,
  Loader2,
  BarChart3,
  LineChart,
  PieChart,
  Shield,
  Palette,
  Globe,
  Lock,
  HelpCircle,
  LogOut,
  ChevronDown,
  Eye,
  EyeOff,
  ChevronLeft,
  X,
  Edit,
  Coins,
  Gamepad2,
  TestTube,
  Moon,
  Sun,
  Mic,
  Image,
  Smile,
  MoreVertical,
  Clock,
  PartyPopper,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { projectId, publicAnonKey } from './utils/supabase/info';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart as RechartsBarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart as RechartsPieChart, Cell, Pie } from 'recharts';
import saiLogo from 'figma:asset/21a63781aeabd4ba9f74d7c4de251453db3818ce.png';

type Screen = 'onboarding' | 'login' | 'signup' | 'profile-setup' | 'home' | 'test-selection' | 'test-live' | 'test-results' | 'leaderboard' | 'messages' | 'profile' | 'challenges' | 'settings' | 'notifications' | 'chat' | 'edit-profile' | 'theme-settings' | 'user-profile' | 'challenge-tracking' | 'tournaments';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentStatsCard, setCurrentStatsCard] = useState(0);
  const [leaderboardView, setLeaderboardView] = useState('national');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [selectedUserProfile, setSelectedUserProfile] = useState(null);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    address: '',
    phone: '',
    email: '',
    avatar: '',
    rank: 156,
    points: 2450,
    achievements: 12,
    testsCompleted: 34,
    currentXP: 2450,
    nextLevelXP: 3000
  });
  
  // Mock data for challenges
  const [challenges, setChallenges] = useState([
    {
      id: 1,
      challenger: 'Arjun Patel',
      challengerAvatar: 'AP',
      testType: 'Shuttle Run',
      status: 'pending',
      timeLimit: '24 hours',
      reward: '50 points',
      date: new Date().toISOString()
    },
    {
      id: 2,
      challenger: 'Priya Singh', 
      challengerAvatar: 'PS',
      testType: '100m Sprint',
      status: 'accepted',
      timeLimit: '12 hours',
      reward: '75 points',
      date: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 3,
      challenger: 'Rohit Kumar',
      challengerAvatar: 'RK', 
      testType: 'Push-ups',
      status: 'completed',
      timeLimit: 'Expired',
      reward: '60 points',
      date: new Date(Date.now() - 172800000).toISOString()
    }
  ]);

  // Mock data for tournaments
  const upcomingTournaments = [
    {
      id: 1,
      name: 'National Youth Athletics Championship',
      location: 'Jawaharlal Nehru Stadium, New Delhi',
      date: '2025-03-15',
      time: '09:00 AM',
      type: 'National',
      registrationOpen: true,
      participants: 1250
    },
    {
      id: 2,
      name: 'State Level Fitness Challenge',
      location: 'Sports Complex, Mumbai',
      date: '2025-02-28',
      time: '07:00 AM',
      type: 'State',
      registrationOpen: true,
      participants: 450
    },
    {
      id: 3,
      name: 'District Speed Championships',
      location: 'City Stadium, Pune',
      date: '2025-02-20',
      time: '06:00 AM',
      type: 'District',
      registrationOpen: false,
      participants: 200
    }
  ];
  const [leaderboardData, setLeaderboardData] = useState([
    { rank: 1, name: 'Arjun Patel', score: 3250, state: 'Maharashtra', district: 'Mumbai', avatar: 'AP', testsCompleted: 45, achievements: 18 },
    { rank: 2, name: 'Priya Singh', score: 3180, state: 'Karnataka', district: 'Bengaluru', avatar: 'PS', testsCompleted: 42, achievements: 16 },
    { rank: 3, name: 'Rohit Kumar', score: 3120, state: 'Punjab', district: 'Ludhiana', avatar: 'RK', testsCompleted: 41, achievements: 15 },
    { rank: 4, name: 'Sneha Reddy', score: 3050, state: 'Telangana', district: 'Hyderabad', avatar: 'SR', testsCompleted: 38, achievements: 14 },
    { rank: 5, name: 'Vikram Rao', score: 2980, state: 'Kerala', district: 'Kochi', avatar: 'VR', testsCompleted: 37, achievements: 13 },
    { rank: 6, name: 'Anjali Sharma', score: 2920, state: 'Rajasthan', district: 'Jaipur', avatar: 'AS', testsCompleted: 35, achievements: 12 },
    { rank: 7, name: 'Kiran Joshi', score: 2880, state: 'Gujarat', district: 'Ahmedabad', avatar: 'KJ', testsCompleted: 34, achievements: 11 },
    { rank: 8, name: 'Deepika Nair', score: 2850, state: 'Tamil Nadu', district: 'Chennai', avatar: 'DN', testsCompleted: 33, achievements: 11 },
    { rank: 9, name: 'Rahul Gupta', score: 2820, state: 'Uttar Pradesh', district: 'Lucknow', avatar: 'RG', testsCompleted: 32, achievements: 10 },
    { rank: 10, name: 'Meera Patel', score: 2790, state: 'Maharashtra', district: 'Pune', avatar: 'MP', testsCompleted: 31, achievements: 10 },
    { rank: 11, name: 'Suresh Kumar', score: 2760, state: 'Haryana', district: 'Gurgaon', avatar: 'SK', testsCompleted: 30, achievements: 9 },
    { rank: 12, name: 'Kavita Singh', score: 2730, state: 'Madhya Pradesh', district: 'Bhopal', avatar: 'KS', testsCompleted: 29, achievements: 9 }
  ]);

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
    setError('');
  };

  const handleSignup = async () => {
    setLoading(true);
    setError('');

    try {
      if (!user.name || !user.email || !user.phone) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-b6497cc9/signup`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify(user)
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Signup failed');
        }

        console.log('Signup successful:', data);
        
        // Update user state with profile data
        if (data.profile) {
          setUser(prev => ({
            ...prev,
            ...data.profile
          }));
        }

        // Navigate to home since account is created
        navigateToScreen('home');

      } catch (networkError) {
        // If server is unavailable, continue with demo mode
        console.warn('Server unavailable, continuing in demo mode:', networkError.message);
        
        // Set default demo values
        setUser(prev => ({
          ...prev,
          rank: 156,
          points: 2450,
          achievements: 12,
          testsCompleted: 34,
          currentXP: 2450,
          nextLevelXP: 3000
        }));

        // Navigate to profile setup for a complete demo experience
        navigateToScreen('profile-setup');
      }

    } catch (err) {
      console.error('Signup error:', err);
      setError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    setLoading(true);
    setError('');

    try {
      // Add a small delay to simulate server processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate to home after profile setup (works in demo mode)
      navigateToScreen('home');
    } catch (err) {
      console.error('Profile update error:', err);
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchLeaderboard = async () => {
    setLeaderboardLoading(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-b6497cc9/leaderboard`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.leaderboard && Array.isArray(data.leaderboard) && data.leaderboard.length > 0) {
        console.log('Leaderboard fetched successfully:', data.leaderboard.length, 'athletes');
        setLeaderboardData(data.leaderboard);
        setIsOnline(true);
      } else {
        console.warn('Leaderboard data empty or invalid format, using fallback data');
        setIsOnline(false);
        // Keep the existing mock data as fallback
      }
    } catch (err) {
      console.warn('Failed to fetch leaderboard, using fallback data:', err.message);
      setIsOnline(false);
      // Keep the existing mock data as fallback - this allows the app to work offline
    } finally {
      setLeaderboardLoading(false);
    }
  };

  useEffect(() => {
    if (currentScreen === 'leaderboard') {
      fetchLeaderboard();
    }
  }, [currentScreen]);

  // Mock data for demonstrations
  const recentTests = [
    { name: 'Shuttle Run', score: '12.5s', date: '2 hours ago', verified: true },
    { name: 'Vertical Jump', score: '65cm', date: '1 day ago', verified: true },
    { name: 'Push-ups', score: '42 reps', date: '3 days ago', verified: false }
  ];

  // Performance data for charts
  const performanceData = [
    { name: 'Mon', points: 2100 },
    { name: 'Tue', points: 2200 },
    { name: 'Wed', points: 2150 },
    { name: 'Thu', points: 2300 },
    { name: 'Fri', points: 2250 },
    { name: 'Sat', points: 2400 },
    { name: 'Sun', points: 2450 },
  ];

  const testStats = [
    { test: 'Speed', score: 85, fullMark: 100 },
    { test: 'Strength', score: 78, fullMark: 100 },
    { test: 'Endurance', score: 92, fullMark: 100 },
    { test: 'Agility', score: 88, fullMark: 100 },
    { test: 'Flexibility', score: 75, fullMark: 100 },
    { test: 'Balance', score: 82, fullMark: 100 },
  ];

  const monthlyProgress = [
    { month: 'Jan', tests: 8, points: 1200 },
    { month: 'Feb', tests: 12, points: 1850 },
    { month: 'Mar', tests: 15, points: 2100 },
    { month: 'Apr', tests: 18, points: 2450 },
  ];

  const testDistribution = [
    { name: 'Shuttle Run', value: 30, color: '#3B82F6' },
    { name: 'Push-ups', value: 25, color: '#10B981' },
    { name: 'Vertical Jump', value: 20, color: '#8B5CF6' },
    { name: 'Sit-ups', value: 15, color: '#F59E0B' },
    { name: 'Others', value: 10, color: '#EF4444' },
  ];

  const fitnessTests = [
    { name: 'Shuttle Run', duration: '2 min', icon: Timer, color: 'bg-blue-500' },
    { name: 'Vertical Jump', duration: '1 min', icon: TrendingUp, color: 'bg-green-500' },
    { name: 'Push-ups', duration: '2 min', icon: Activity, color: 'bg-purple-500' },
    { name: 'Sit-ups', duration: '2 min', icon: Target, color: 'bg-orange-500' },
    { name: 'Plank Hold', duration: '5 min', icon: Zap, color: 'bg-red-500' },
    { name: 'Burpees', duration: '3 min', icon: Play, color: 'bg-pink-500' }
  ];

  if (currentScreen === 'onboarding') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center p-6">
        <motion.div 
          className="text-center space-y-8 max-w-md"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Powered by SAI */}
          <motion.div
            className="flex items-center justify-center space-x-2 mb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <img src={saiLogo} alt="SAI Logo" className="w-10 h-10" />
            <span className="text-sm text-gray-600">Powered by Sports Authority of India</span>
          </motion.div>

          <motion.div
            className="relative w-32 h-32 mx-auto mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Trophy className="w-16 h-16 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
              <Star className="w-4 h-4 text-yellow-800" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h1 className="text-3xl mb-4 text-gray-900">SAI FitTest</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Transform your smartphone into a standardized digital testing ground. 
              Get discovered by the Sports Authority of India.
            </p>
          </motion.div>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Button 
              onClick={() => navigateToScreen('signup')}
              disabled={loading}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
            
            <Button 
              onClick={() => navigateToScreen('login')}
              variant="outline"
              disabled={loading}
              className="w-full h-12 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 disabled:opacity-50"
            >
              I already have an account
            </Button>

            {error && (
              <motion.div 
                className="text-red-600 text-sm text-center pt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </motion.div>
            )}
          </motion.div>

          <motion.div
            className="flex items-center justify-center space-x-6 pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <div className="text-center">
              <div className="text-2xl text-blue-600 mb-1">50K+</div>
              <div className="text-xs text-gray-500">Athletes</div>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl text-green-600 mb-1">1M+</div>
              <div className="text-xs text-gray-500">Tests</div>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl text-purple-600 mb-1">500+</div>
              <div className="text-xs text-gray-500">SAI Selections</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  if (currentScreen === 'login' || currentScreen === 'signup') {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="flex-1 p-6 flex flex-col justify-center max-w-md mx-auto w-full">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <img src={saiLogo} alt="SAI Logo" className="w-8 h-8" />
              <span className="text-lg text-gray-900">SAI FitTest</span>
            </div>
            <h1 className="text-2xl text-gray-900 mb-2">
              {currentScreen === 'login' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-gray-600">
              {currentScreen === 'login' 
                ? 'Sign in to continue your fitness journey' 
                : 'Join thousands of athletes on SAI FitTest'
              }
            </p>
          </motion.div>

          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Button 
              variant="outline" 
              className="w-full h-12 border-2 border-gray-200 rounded-xl flex items-center justify-center space-x-3 hover:bg-gray-50"
            >
              <Mail className="w-5 h-5" />
              <span>Continue with Google</span>
            </Button>

            <div className="flex items-center space-x-4">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-sm text-gray-500">or</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              {currentScreen === 'signup' && (
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input 
                    id="name" 
                    placeholder="Enter your full name"
                    className="h-12 rounded-xl border-2"
                    value={user.name}
                    onChange={(e) => setUser(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
              )}

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="Enter your email"
                  className="h-12 rounded-xl border-2"
                  value={user.email}
                  onChange={(e) => setUser(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              
              {currentScreen === 'login' ? (
                <div>
                  <Label htmlFor="password">Password *</Label>
                  <div className="relative">
                    <Input 
                      id="password" 
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="h-12 rounded-xl border-2 pr-12"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="Enter your phone number"
                    className="h-12 rounded-xl border-2"
                    value={user.phone}
                    onChange={(e) => setUser(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
              )}
            </div>

            <div className="pt-4">
              <Button 
                onClick={() => currentScreen === 'login' ? navigateToScreen('home') : (currentScreen === 'signup' ? handleSignup() : navigateToScreen('profile-setup'))}
                disabled={loading}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {currentScreen === 'login' ? 'Signing In...' : 'Creating Account...'}
                  </>
                ) : (
                  <>
                    {currentScreen === 'login' ? 'Sign In' : 'Continue'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>

            {error && (
              <motion.div 
                className="text-red-600 text-sm text-center pt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </motion.div>
            )}

            <div className="text-center pt-4">
              <button
                onClick={() => navigateToScreen(currentScreen === 'login' ? 'signup' : 'login')}
                className="text-blue-600 hover:text-blue-700"
              >
                {currentScreen === 'login' 
                  ? "Don't have an account? Sign up" 
                  : "Already have an account? Sign in"
                }
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'profile-setup') {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <motion.div 
          className="flex-1 p-6 max-w-md mx-auto w-full"
          {...fadeInUp}
        >
          <motion.div className="text-center mb-8" variants={fadeInUp}>
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-2xl text-gray-900 mb-2">Complete Your Profile</h1>
            <p className="text-gray-600">Help us personalize your fitness journey</p>
          </motion.div>

          <motion.div className="space-y-6" variants={staggerChildren} initial="initial" animate="animate">
            <motion.div className="grid grid-cols-2 gap-4" variants={fadeInUp}>
              <div>
                <Label htmlFor="age">Age</Label>
                <Input 
                  id="age" 
                  type="number" 
                  placeholder="25"
                  className="h-12 rounded-xl border-2"
                  value={user.age}
                  onChange={(e) => setUser(prev => ({ ...prev, age: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender</Label>
                <select 
                  id="gender"
                  className="w-full h-12 px-3 rounded-xl border-2 border-input bg-background"
                  value={user.gender}
                  onChange={(e) => setUser(prev => ({ ...prev, gender: e.target.value }))}
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </motion.div>

            <motion.div className="grid grid-cols-2 gap-4" variants={fadeInUp}>
              <div>
                <Label htmlFor="height">Height (cm)</Label>
                <Input 
                  id="height" 
                  type="number" 
                  placeholder="175"
                  className="h-12 rounded-xl border-2"
                  value={user.height}
                  onChange={(e) => setUser(prev => ({ ...prev, height: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input 
                  id="weight" 
                  type="number" 
                  placeholder="70"
                  className="h-12 rounded-xl border-2"
                  value={user.weight}
                  onChange={(e) => setUser(prev => ({ ...prev, weight: e.target.value }))}
                />
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Label htmlFor="address">Address</Label>
              <Input 
                id="address" 
                placeholder="City, State"
                className="h-12 rounded-xl border-2"
                value={user.address}
                onChange={(e) => setUser(prev => ({ ...prev, address: e.target.value }))}
              />
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Label>Achievements (Optional)</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">Upload certificates or achievements</p>
              </div>
            </motion.div>

            <motion.div className="pt-6" variants={fadeInUp}>
              <Button 
                onClick={handleUpdateProfile}
                disabled={loading}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving Profile...
                  </>
                ) : (
                  <>
                    Complete Setup
                    <Check className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </motion.div>

            {error && (
              <motion.div 
                className="text-red-600 text-sm text-center pt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    );
  }

  if (currentScreen === 'home') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div 
              className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2 transition-colors"
              onClick={() => navigateToScreen('profile')}
            >
              <Avatar className="w-12 h-12">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="bg-blue-500 text-white">
                  {user.name ? user.name.split(' ').map(n => n[0]).join('') : 'AT'}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-lg text-gray-900">
                  {user.name || 'Athlete'}
                </h2>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="text-xs">
                    Rank #{user.rank}
                  </Badge>
                  <span className="text-sm text-gray-500">{user.address || 'India'}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <img src={saiLogo} alt="SAI" className="w-6 h-6" />
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-10 h-10 p-0"
                onClick={() => navigateToScreen('notifications')}
              >
                <Bell className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-10 h-10 p-0"
                onClick={() => navigateToScreen('settings')}
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards Carousel */}
        <motion.div 
          className="py-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <motion.div className="relative overflow-hidden mb-6" variants={fadeInUp}>
            <div className="px-6">
              <motion.div 
                className="flex space-x-4 transition-transform duration-300 ease-out"
                style={{ transform: `translateX(-${currentStatsCard * (100)}%)` }}
              >
                {/* Points Card */}
                <motion.div 
                  className="min-w-full"
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className={`text-center p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 ${currentStatsCard !== 0 ? 'shadow-xl opacity-80 scale-95' : ''}`}>
                    <CardContent className="p-0">
                      <div className="flex items-center justify-center mb-3">
                        <Coins className="w-8 h-8 mr-2" />
                        <span className="text-lg opacity-90">Points</span>
                      </div>
                      <div className="text-4xl mb-2">{user.points}</div>
                      <div className="text-sm opacity-80">+50 this week</div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Badges Card */}
                <motion.div 
                  className="min-w-full"
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className={`text-center p-6 bg-gradient-to-br from-green-500 to-green-600 text-white border-0 ${currentStatsCard !== 1 ? 'shadow-xl opacity-80 scale-95' : ''}`}>
                    <CardContent className="p-0">
                      <div className="flex items-center justify-center mb-3">
                        <Award className="w-8 h-8 mr-2" />
                        <span className="text-lg opacity-90">Badges</span>
                      </div>
                      <div className="text-4xl mb-2">{user.achievements}</div>
                      <div className="text-sm opacity-80">2 new this month</div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Tests Card */}
                <motion.div 
                  className="min-w-full"
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className={`text-center p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 ${currentStatsCard !== 2 ? 'shadow-xl opacity-80 scale-95' : ''}`}>
                    <CardContent className="p-0">
                      <div className="flex items-center justify-center mb-3">
                        <TestTube className="w-8 h-8 mr-2" />
                        <span className="text-lg opacity-90">Tests</span>
                      </div>
                      <div className="text-4xl mb-2">{user.testsCompleted}</div>
                      <div className="text-sm opacity-80">3 this week</div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center space-x-2 mt-4">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStatsCard(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentStatsCard === index ? 'bg-blue-600 w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {/* Swipe Buttons */}
            <button
              onClick={() => setCurrentStatsCard((prev) => prev > 0 ? prev - 1 : 2)}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentStatsCard((prev) => prev < 2 ? prev + 1 : 0)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* XP Progress Bar */}
          <motion.div className="px-6 mb-6" variants={fadeInUp}>
            <Card className="p-4">
              <CardContent className="p-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">XP Progress</span>
                  <span className="text-sm text-gray-600">{user.currentXP} / {user.nextLevelXP} XP</span>
                </div>
                <div className="relative">
                  <Progress 
                    value={(user.currentXP / user.nextLevelXP) * 100} 
                    className="h-3 bg-gray-200"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-yellow-500" />
                  </div>
                </div>
                <div className="text-center mt-2">
                  <span className="text-xs text-gray-500">
                    {user.nextLevelXP - user.currentXP} XP to next level
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Action */}
          <motion.div variants={fadeInUp}>
            <Card className="mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg mb-2">Ready for your next test?</h3>
                    <p className="text-blue-100 text-sm">Improve your rank and get discovered</p>
                  </div>
                  <Button 
                    onClick={() => navigateToScreen('test-selection')}
                    className="bg-white text-blue-600 hover:bg-blue-50"
                  >
                    Start Test
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div variants={fadeInUp}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-gray-900">Recent Activity</h3>
              <Button variant="ghost" size="sm">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="space-y-3">
              {recentTests.map((test, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  custom={index}
                >
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Activity className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <div className="text-sm text-gray-900">{test.name}</div>
                            <div className="text-xs text-gray-500">{test.date}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-900">{test.score}</div>
                          {test.verified ? (
                            <Badge variant="secondary" className="text-xs">
                              <Check className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-xs">
                              Pending
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Weekly Progress Cards Carousel */}
          <motion.div 
            className="px-6 py-6"
            variants={fadeInUp}
          >
            <h3 className="text-lg text-gray-900 mb-4">Weekly Progress</h3>
            <div className="relative overflow-hidden">
              <div className="flex space-x-4 transition-transform duration-300 ease-out">
                {/* Performance Chart Card */}
                <Card className="min-w-[300px] max-w-[300px]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Performance Trend</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="h-32 mb-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsLineChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false}
                            tick={{ fontSize: 10, fill: '#6b7280' }}
                          />
                          <YAxis hide />
                          <Line 
                            type="monotone" 
                            dataKey="points" 
                            stroke="#3B82F6" 
                            strokeWidth={2}
                            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 3 }}
                            activeDot={{ r: 4, fill: '#3B82F6' }}
                          />
                        </RechartsLineChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div>
                        <div className="text-lg text-blue-600">+{user.points - 2400}</div>
                        <div className="text-xs text-gray-500">This Week</div>
                      </div>
                      <div>
                        <div className="text-lg text-green-600">↗ 12%</div>
                        <div className="text-xs text-gray-500">Growth</div>
                      </div>
                      <div>
                        <div className="text-lg text-purple-600">{user.testsCompleted}</div>
                        <div className="text-xs text-gray-500">Tests</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Activity Breakdown Card */}
                <Card className="min-w-[300px] max-w-[300px]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Activity Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Tests Completed</span>
                        <span className="text-sm text-gray-900">7</span>
                      </div>
                      <Progress value={70} className="h-2" />
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Challenges Won</span>
                        <span className="text-sm text-gray-900">3</span>
                      </div>
                      <Progress value={60} className="h-2" />
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Streak Days</span>
                        <span className="text-sm text-gray-900">5</span>
                      </div>
                      <Progress value={83} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                {/* Achievement Card */}
                <Card className="min-w-[300px] max-w-[300px] bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center">
                      <Trophy className="w-4 h-4 mr-2 text-yellow-600" />
                      This Week's Highlights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                          <Star className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-900">Personal Best</div>
                          <div className="text-xs text-gray-500">Shuttle Run - 12.3s</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-900">Rank Jump</div>
                          <div className="text-xs text-gray-500">+8 positions</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                          <Zap className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-900">Consistency</div>
                          <div className="text-xs text-gray-500">7 day streak</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>

          {/* Upcoming Tournaments Section */}
          <motion.div variants={fadeInUp}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-gray-900">Upcoming Tournaments</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigateToScreen('tournaments')}
              >
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="space-y-3">
              {upcomingTournaments.slice(0, 2).map((tournament, index) => (
                <motion.div
                  key={tournament.id}
                  variants={fadeInUp}
                  custom={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="cursor-pointer hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="text-sm text-gray-900 line-clamp-1">{tournament.name}</h4>
                            <Badge variant={tournament.type === 'National' ? 'default' : tournament.type === 'State' ? 'secondary' : 'outline'} className="text-xs">
                              {tournament.type}
                            </Badge>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              <MapPin className="w-3 h-3" />
                              <span className="line-clamp-1">{tournament.location}</span>
                            </div>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1 text-xs text-gray-500">
                                <Calendar className="w-3 h-3" />
                                <span>{new Date(tournament.date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center space-x-1 text-xs text-gray-500">
                                <Clock className="w-3 h-3" />
                                <span>{tournament.time}</span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-1 text-xs text-gray-500">
                              <Users className="w-3 h-3" />
                              <span>{tournament.participants} participants</span>
                            </div>
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          className={`ml-4 ${tournament.registrationOpen ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400'}`}
                          disabled={!tournament.registrationOpen}
                        >
                          {tournament.registrationOpen ? 'Register' : 'Closed'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3">
          <div className="flex items-center justify-around">
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-blue-600"
              onClick={() => navigateToScreen('home')}
            >
              <Home className="w-7 h-7" />
              <span className="text-xs">Home</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('leaderboard')}
            >
              <Trophy className="w-7 h-7" />
              <span className="text-xs">Ranking</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('messages')}
            >
              <MessageCircle className="w-7 h-7" />
              <span className="text-xs">Messages</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('profile')}
            >
              <User className="w-7 h-7" />
              <span className="text-xs">Profile</span>
            </Button>
          </div>
        </div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'test-selection') {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <motion.div 
          className="px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigateToScreen('home')}
              className="w-10 h-10 p-0"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </Button>
            <h1 className="text-xl text-gray-900">Select Fitness Test</h1>
          </div>
        </motion.div>

        {/* Hero Section */}
        <motion.div 
          className="px-6 py-8 bg-gradient-to-r from-blue-50 to-purple-50"
          {...fadeInUp}
        >
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <Target className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl text-gray-900">Choose Your Challenge</h2>
            <p className="text-gray-600">Select a fitness test and let AI verify your performance</p>
          </div>
        </motion.div>

        {/* Test Grid */}
        <motion.div 
          className="px-6 py-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <div className="grid grid-cols-2 gap-4">
            {fitnessTests.map((test, index) => {
              const IconComponent = test.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className="cursor-pointer hover:shadow-lg transition-all duration-200"
                    onClick={() => navigateToScreen('test-live')}
                  >
                    <CardContent className="p-6 text-center space-y-4">
                      <div className={`w-16 h-16 ${test.color} rounded-2xl flex items-center justify-center mx-auto`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm text-gray-900 mb-1">{test.name}</h3>
                        <p className="text-xs text-gray-500">{test.duration}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        AI Verified
                      </Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    );
  }

  if (currentScreen === 'test-live') {
    return (
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
        {/* Camera View Background */}
        <div className="absolute inset-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1734668486909-4637ecd66408?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdGVzdGluZyUyMHRyYWluaW5nJTIwZ3ltfGVufDF8fHx8MTc1NzUyMzAwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Fitness testing environment"
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        {/* AR Overlay */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Top Bar */}
          <motion.div 
            className="px-6 py-4 flex items-center justify-between"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigateToScreen('test-selection')}
              className="w-10 h-10 p-0 text-white hover:bg-white/20"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </Button>
            <div className="text-center">
              <div className="text-sm opacity-80">Shuttle Run</div>
              <div className="text-lg">02:00</div>
            </div>
            <div className="w-10 h-10"></div>
          </motion.div>

          {/* Center Content */}
          <div className="flex-1 flex flex-col items-center justify-center px-6">
            {/* AI Feedback */}
            <motion.div
              className="bg-black/60 backdrop-blur-sm rounded-2xl p-6 mb-8 text-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-3xl mb-2">15</div>
              <div className="text-sm opacity-80">Reps Completed</div>
            </motion.div>

            {/* Real-time Instructions */}
            <motion.div
              className="bg-blue-500/20 backdrop-blur-sm rounded-xl p-4 text-center mb-8"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-sm">Good form! Keep your back straight</div>
            </motion.div>

            {/* Progress Ring */}
            <motion.div
              className="relative w-32 h-32"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: "spring" }}
            >
              <div className="absolute inset-0 rounded-full border-4 border-white/20"></div>
              <div className="absolute inset-0 rounded-full border-4 border-green-400 border-t-transparent transform rotate-45"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg">75%</div>
                  <div className="text-xs opacity-80">Complete</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Controls */}
          <motion.div 
            className="px-6 py-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <div className="flex items-center justify-center space-x-8">
              <Button 
                variant="ghost" 
                size="sm"
                className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 text-white"
              >
                <Camera className="w-6 h-6" />
              </Button>
              
              <Button 
                onClick={() => navigateToScreen('test-results')}
                className="w-20 h-20 rounded-full bg-red-500 hover:bg-red-600 text-white"
              >
                <div className="w-8 h-8 bg-white rounded-sm"></div>
              </Button>
              
              <Button 
                variant="ghost" 
                size="sm"
                className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 text-white"
              >
                <Settings className="w-6 h-6" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'test-results') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        <motion.div 
          className="px-6 py-8 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Success Animation */}
          <motion.div
            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            <Check className="w-12 h-12 text-white" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="text-2xl text-gray-900 mb-2">Test Completed!</h1>
            <p className="text-gray-600 mb-8">Your performance has been recorded and is being verified</p>
          </motion.div>

          {/* Results Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-center">Shuttle Run Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl text-blue-600 mb-2">12.5s</div>
                  <div className="text-sm text-gray-500">Personal Best: 13.2s</div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg text-gray-900">25</div>
                    <div className="text-xs text-gray-500">Reps</div>
                  </div>
                  <div>
                    <div className="text-lg text-gray-900">95%</div>
                    <div className="text-xs text-gray-500">Form Score</div>
                  </div>
                  <div>
                    <div className="text-lg text-gray-900">+50</div>
                    <div className="text-xs text-gray-500">Points</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Rank Improvement</span>
                    <Badge className="bg-green-100 text-green-800">+3 positions</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">AI Verification</span>
                    <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Button 
              onClick={() => navigateToScreen('leaderboard')}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
            >
              View Rankings
              <Trophy className="w-4 h-4 ml-2" />
            </Button>
            
            <Button 
              onClick={() => navigateToScreen('test-selection')}
              variant="outline"
              className="w-full h-12 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50"
            >
              Take Another Test
            </Button>

            <Button 
              onClick={() => navigateToScreen('home')}
              variant="ghost"
              className="w-full text-blue-600"
            >
              Back to Home
            </Button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  if (currentScreen === 'leaderboard') {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <motion.div 
          className="px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigateToScreen('home')}
              className="w-10 h-10 p-0"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </Button>
            <h1 className="text-xl text-gray-900">Rankings</h1>
          </div>
        </motion.div>

        {/* Loading Indicator */}
        {leaderboardLoading && (
          <motion.div 
            className="px-6 py-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center justify-center space-x-2">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              <span className="text-sm text-gray-600">Loading latest rankings...</span>
            </div>
          </motion.div>
        )}

        {/* Offline Indicator */}
        {!isOnline && !leaderboardLoading && (
          <motion.div 
            className="mx-6 mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-xl"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center space-x-2 text-center justify-center">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-yellow-700">Showing demo data - Server connection unavailable</span>
            </div>
          </motion.div>
        )}

        {/* Search Bar */}
        <motion.div 
          className="px-6 py-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search athletes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 rounded-xl"
            />
          </div>
          
          <Tabs value={leaderboardView} onValueChange={setLeaderboardView} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="national">National</TabsTrigger>
              <TabsTrigger value="state">State</TabsTrigger>
              <TabsTrigger value="district">District</TabsTrigger>
            </TabsList>

            <TabsContent value="national">
              <motion.div
                variants={staggerChildren}
                initial="initial"
                animate="animate"
              >
                {/* Filtered Results */}
                {searchQuery && (
                  <div className="mb-4 text-sm text-gray-600">
                    Showing results for "{searchQuery}"
                  </div>
                )}
                {/* Top 3 Podium */}
                {leaderboardData && leaderboardData.length >= 3 && (
                  <motion.div 
                    className="mb-8"
                    variants={fadeInUp}
                  >
                    <div className="flex items-end justify-center space-x-4 mb-6">
                      {/* 2nd Place */}
                      <div className="text-center">
                        <Avatar className="w-16 h-16 mx-auto mb-2">
                          <AvatarFallback className="bg-gray-400 text-white">
                            {leaderboardData[1]?.avatar || 'U2'}
                          </AvatarFallback>
                        </Avatar>
                        <div className="w-20 h-16 bg-gray-300 rounded-t-lg flex items-center justify-center">
                          <Medal className="w-6 h-6 text-gray-600" />
                        </div>
                        <div className="text-xs text-gray-600 mt-1">2nd</div>
                      </div>

                      {/* 1st Place */}
                      <div className="text-center">
                        <Avatar className="w-20 h-20 mx-auto mb-2">
                          <AvatarFallback className="bg-yellow-500 text-white">
                            {leaderboardData[0]?.avatar || 'U1'}
                          </AvatarFallback>
                        </Avatar>
                        <div className="w-20 h-20 bg-yellow-400 rounded-t-lg flex items-center justify-center">
                          <Trophy className="w-8 h-8 text-yellow-800" />
                        </div>
                        <div className="text-xs text-gray-600 mt-1">1st</div>
                      </div>

                      {/* 3rd Place */}
                      <div className="text-center">
                        <Avatar className="w-16 h-16 mx-auto mb-2">
                          <AvatarFallback className="bg-orange-400 text-white">
                            {leaderboardData[2]?.avatar || 'U3'}
                          </AvatarFallback>
                        </Avatar>
                        <div className="w-20 h-12 bg-orange-300 rounded-t-lg flex items-center justify-center">
                          <Award className="w-5 h-5 text-orange-700" />
                        </div>
                        <div className="text-xs text-gray-600 mt-1">3rd</div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Full Leaderboard */}
                <div className="space-y-3">
                  {leaderboardData && leaderboardData.length > 0 ? (
                    leaderboardData
                      .filter(athlete => 
                        !searchQuery || 
                        athlete?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        athlete?.state?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        athlete?.district?.toLowerCase().includes(searchQuery.toLowerCase())
                      )
                      .map((athlete, index) => (
                      <motion.div
                        key={athlete?.userId || index}
                        variants={fadeInUp}
                        custom={index}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Card 
                          className={`cursor-pointer hover:shadow-md transition-all ${index === 0 ? "ring-2 ring-yellow-400" : ""}`}
                          onClick={() => {
                            setSelectedUserProfile(athlete);
                            navigateToScreen('user-profile');
                          }}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-4">
                              <div className="text-lg text-gray-500 w-8 text-center">
                                #{athlete?.rank || index + 1}
                              </div>
                              <Avatar className="w-12 h-12">
                                <AvatarFallback className={
                                  index === 0 ? "bg-yellow-500 text-white" :
                                  index === 1 ? "bg-gray-400 text-white" :
                                  index === 2 ? "bg-orange-400 text-white" :
                                  "bg-blue-500 text-white"
                                }>
                                  {athlete?.avatar || athlete?.name?.charAt(0) || 'U'}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="text-sm text-gray-900">{athlete?.name || 'Unknown Athlete'}</div>
                                <div className="text-xs text-gray-500">{athlete?.state || athlete?.address || 'Unknown'}</div>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Badge variant="outline" className="text-xs">
                                    {athlete?.testsCompleted || 0} tests
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    {athlete?.achievements || 0} badges
                                  </Badge>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm text-gray-900">{athlete?.score || athlete?.points || 0}</div>
                                <div className="text-xs text-gray-500">points</div>
                                <ChevronRight className="w-4 h-4 text-gray-400 mt-1" />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Trophy className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">
                        {searchQuery ? `No athletes found for "${searchQuery}"` : 'No athletes found'}
                      </p>
                    </div>
                  )}

                  {/* Current User Position */}
                  <motion.div variants={fadeInUp}>
                    <Card className="bg-blue-50 border-blue-200">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-4">
                          <div className="text-lg text-blue-600 w-8 text-center">
                            #{user.rank}
                          </div>
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-blue-500 text-white">
                              {user.name ? user.name.split(' ').map(n => n[0]).join('') : 'AT'}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="text-sm text-gray-900">{user.name || 'You'}</div>
                            <div className="text-xs text-gray-500">{user.address || 'Your State'}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-900">{user.points}</div>
                            <div className="text-xs text-gray-500">points</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="state">
              <motion.div
                variants={staggerChildren}
                initial="initial"
                animate="animate"
              >
                <div className="space-y-3">
                  {leaderboardData
                    .filter(athlete => athlete?.state === user.address?.split(',')[1]?.trim() || athlete?.state === 'Maharashtra')
                    .filter(athlete => 
                      !searchQuery || 
                      athlete?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      athlete?.district?.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .slice(0, 8)
                    .map((athlete, index) => (
                    <motion.div
                      key={athlete?.userId || index}
                      variants={fadeInUp}
                      custom={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card 
                        className={`cursor-pointer hover:shadow-md transition-all ${index === 0 ? "ring-2 ring-green-400" : ""}`}
                        onClick={() => {
                          setSelectedUserProfile(athlete);
                          navigateToScreen('user-profile');
                        }}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-4">
                            <div className="text-lg text-gray-500 w-8 text-center">
                              #{index + 1}
                            </div>
                            <Avatar className="w-12 h-12">
                              <AvatarFallback className={
                                index === 0 ? "bg-green-500 text-white" :
                                index === 1 ? "bg-blue-400 text-white" :
                                index === 2 ? "bg-purple-400 text-white" :
                                "bg-gray-500 text-white"
                              }>
                                {athlete?.avatar || athlete?.name?.charAt(0) || 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="text-sm text-gray-900">{athlete?.name || 'Unknown Athlete'}</div>
                              <div className="text-xs text-gray-500">{athlete?.district}</div>
                              <Badge variant="secondary" className="text-xs mt-1">State Champion</Badge>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-gray-900">{athlete?.score || 0}</div>
                              <div className="text-xs text-gray-500">points</div>
                              <ChevronRight className="w-4 h-4 text-gray-400 mt-1" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="district">
              <motion.div
                variants={staggerChildren}
                initial="initial"
                animate="animate"
              >
                <div className="space-y-3">
                  {leaderboardData
                    .filter(athlete => athlete?.district === user.address?.split(',')[0]?.trim() || athlete?.district === 'Mumbai')
                    .filter(athlete => 
                      !searchQuery || 
                      athlete?.name?.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .slice(0, 6)
                    .map((athlete, index) => (
                    <motion.div
                      key={athlete?.userId || index}
                      variants={fadeInUp}
                      custom={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card 
                        className={`cursor-pointer hover:shadow-md transition-all ${index === 0 ? "ring-2 ring-purple-400" : ""}`}
                        onClick={() => {
                          setSelectedUserProfile(athlete);
                          navigateToScreen('user-profile');
                        }}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-4">
                            <div className="text-lg text-gray-500 w-8 text-center">
                              #{index + 1}
                            </div>
                            <Avatar className="w-12 h-12">
                              <AvatarFallback className={
                                index === 0 ? "bg-purple-500 text-white" :
                                index === 1 ? "bg-pink-400 text-white" :
                                index === 2 ? "bg-indigo-400 text-white" :
                                "bg-gray-500 text-white"
                              }>
                                {athlete?.avatar || athlete?.name?.charAt(0) || 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="text-sm text-gray-900">{athlete?.name || 'Unknown Athlete'}</div>
                              <div className="text-xs text-gray-500">{athlete?.district}</div>
                              <Badge variant="secondary" className="text-xs mt-1">District Leader</Badge>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-gray-900">{athlete?.score || 0}</div>
                              <div className="text-xs text-gray-500">points</div>
                              <ChevronRight className="w-4 h-4 text-gray-400 mt-1" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3">
          <div className="flex items-center justify-around">
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('home')}
            >
              <Home className="w-7 h-7" />
              <span className="text-xs">Home</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-blue-600"
              onClick={() => navigateToScreen('leaderboard')}
            >
              <Trophy className="w-7 h-7" />
              <span className="text-xs">Ranking</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('messages')}
            >
              <MessageCircle className="w-7 h-7" />
              <span className="text-xs">Messages</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('profile')}
            >
              <User className="w-7 h-7" />
              <span className="text-xs">Profile</span>
            </Button>
          </div>
        </div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'messages') {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <motion.div 
          className="px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigateToScreen('home')}
                className="w-10 h-10 p-0"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </Button>
              <h1 className="text-xl text-gray-900">Messages</h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={() => navigateToScreen('challenge-tracking')}
                variant="outline"
                className="border-2 border-gray-200 text-gray-700 rounded-xl px-4 py-2"
              >
                <Trophy className="w-4 h-4 mr-2" />
                My Challenges
              </Button>
              <Button 
                onClick={() => navigateToScreen('challenges')}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-2"
              >
                <Send className="w-4 h-4 mr-2" />
                New Challenge
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Messages List */}
        <motion.div 
          className="px-6 py-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <div className="space-y-4">
            <motion.div variants={fadeInUp}>
              <Card 
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => {
                  setSelectedChatUser({
                    name: 'Arjun Patel',
                    avatar: 'AR',
                    status: 'online',
                    lastSeen: '2h ago'
                  });
                  navigateToScreen('chat');
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-green-500 text-white">AR</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm text-gray-900">Arjun Patel</h3>
                        <span className="text-xs text-gray-500">2h ago</span>
                      </div>
                      <p className="text-sm text-gray-600">Great job on your shuttle run! Want to challenge me?</p>
                      <Badge 
                        className="bg-orange-100 text-orange-800 text-xs mt-2 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedChatUser({
                            name: 'Arjun Patel',
                            avatar: 'AR',
                            status: 'online',
                            lastSeen: '2h ago'
                          });
                          navigateToScreen('chat');
                        }}
                      >
                        Challenge Request
                      </Badge>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card 
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => {
                  setSelectedChatUser({
                    name: 'Priya Singh',
                    avatar: 'PS',
                    status: 'away',
                    lastSeen: '1d ago'
                  });
                  navigateToScreen('chat');
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-purple-500 text-white">PS</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-yellow-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm text-gray-900">Priya Singh</h3>
                        <span className="text-xs text-gray-500">1d ago</span>
                      </div>
                      <p className="text-sm text-gray-600">Congratulations on improving your rank! 🎉</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card 
                className="hover:shadow-md transition-shadow cursor-pointer bg-blue-50 border-blue-200"
                onClick={() => {
                  setSelectedChatUser({
                    name: 'SAI Official',
                    avatar: 'SAI',
                    status: 'online',
                    lastSeen: 'Active now',
                    isOfficial: true
                  });
                  navigateToScreen('chat');
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center relative">
                      <img src={saiLogo} alt="SAI" className="w-6 h-6" />
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm text-gray-900">SAI Official</h3>
                        <span className="text-xs text-gray-500">2d ago</span>
                      </div>
                      <p className="text-sm text-gray-600">You've been shortlisted for the upcoming talent hunt program!</p>
                      <Badge className="bg-blue-100 text-blue-800 text-xs mt-2">
                        Official Message
                      </Badge>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Empty State */}
          <motion.div 
            className="text-center py-12"
            variants={fadeInUp}
          >
            <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg text-gray-600 mb-2">Stay Connected</h3>
            <p className="text-gray-500 text-sm">Challenge other athletes and receive updates from SAI</p>
          </motion.div>
        </motion.div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3">
          <div className="flex items-center justify-around">
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('home')}
            >
              <Home className="w-7 h-7" />
              <span className="text-xs">Home</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('leaderboard')}
            >
              <Trophy className="w-7 h-7" />
              <span className="text-xs">Ranking</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-blue-600"
              onClick={() => navigateToScreen('messages')}
            >
              <MessageCircle className="w-7 h-7" />
              <span className="text-xs">Messages</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('profile')}
            >
              <User className="w-7 h-7" />
              <span className="text-xs">Profile</span>
            </Button>
          </div>
        </div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'profile') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigateToScreen('home')}
                className="w-10 h-10 p-0"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </Button>
              <h1 className="text-xl text-gray-900">Profile</h1>
            </div>
            <Button variant="ghost" size="sm" className="w-10 h-10 p-0">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        {/* Profile Header */}
        <motion.div 
          className="bg-white px-6 py-8 text-center"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          <div className="relative inline-block mb-4">
            <Avatar className="w-24 h-24">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="bg-blue-500 text-white text-2xl">
                {user.name ? user.name.split(' ').map(n => n[0]).join('') : 'AT'}
              </AvatarFallback>
            </Avatar>
            <Button 
              size="sm" 
              className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0 bg-blue-600 hover:bg-blue-700"
              onClick={() => navigateToScreen('edit-profile')}
            >
              <Camera className="w-4 h-4" />
            </Button>
          </div>
          <h2 className="text-xl text-gray-900 mb-1">{user.name || 'Athlete Name'}</h2>
          <p className="text-gray-600 mb-4">{user.address || 'Location'}</p>
          
          <div className="flex items-center justify-center space-x-6">
            <div className="text-center">
              <div className="text-lg text-blue-600">#{user.rank}</div>
              <div className="text-xs text-gray-500">National Rank</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-green-600">{user.points}</div>
              <div className="text-xs text-gray-500">Total Points</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-purple-600">{user.achievements}</div>
              <div className="text-xs text-gray-500">Achievements</div>
            </div>
          </div>
        </motion.div>

        {/* Profile Details */}
        <motion.div 
          className="px-6 py-6 space-y-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {/* Personal Info - Editable */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Personal Information</CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => navigateToScreen('edit-profile')}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-500">Age</Label>
                    <div className="text-sm text-gray-900">{user.age || '25'} years</div>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-500">Gender</Label>
                    <div className="text-sm text-gray-900 capitalize">{user.gender || 'Male'}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-500">Height</Label>
                    <div className="text-sm text-gray-900">{user.height || '175'} cm</div>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-500">Weight</Label>
                    <div className="text-sm text-gray-900">{user.weight || '70'} kg</div>
                  </div>
                </div>
                <div>
                  <Label className="text-sm text-gray-500">Contact</Label>
                  <div className="text-sm text-gray-900">{user.phone || '+91 98765 43210'}</div>
                  <div className="text-sm text-gray-900">{user.email || 'athlete@example.com'}</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Settings Section */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded-lg transition-colors"
                  onClick={() => navigateToScreen('notifications')}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Bell className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Notifications</div>
                      <div className="text-xs text-gray-500">Manage notification preferences</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                
                <div 
                  className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded-lg transition-colors"
                  onClick={() => navigateToScreen('theme-settings')}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <Palette className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Appearance</div>
                      <div className="text-xs text-gray-500">Dark mode, theme settings</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Privacy & Security</div>
                      <div className="text-xs text-gray-500">Manage your privacy settings</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <HelpCircle className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Help & Support</div>
                      <div className="text-xs text-gray-500">FAQs and contact support</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>

                <div 
                  className="flex items-center justify-between cursor-pointer hover:bg-red-50 p-2 -m-2 rounded-lg transition-colors text-red-600"
                  onClick={() => navigateToScreen('onboarding')}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <LogOut className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <div className="text-sm text-red-600">Sign Out</div>
                      <div className="text-xs text-red-500">Log out of your account</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-red-400" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Medal className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Personal Best</div>
                      <div className="text-xs text-gray-500">Shuttle Run - 12.5s</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Rank Improvement</div>
                      <div className="text-xs text-gray-500">+15 positions this month</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Zap className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Consistency Streak</div>
                      <div className="text-xs text-gray-500">7 days in a row</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Performance Charts */}
          <motion.div variants={fadeInUp}>
            <Tabs defaultValue="radar" className="w-full">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Performance Analytics</CardTitle>
                    <TabsList className="grid w-auto grid-cols-4">
                      <TabsTrigger value="radar" className="p-2">
                        <Target className="w-4 h-4" />
                      </TabsTrigger>
                      <TabsTrigger value="bar" className="p-2">
                        <BarChart3 className="w-4 h-4" />
                      </TabsTrigger>
                      <TabsTrigger value="line" className="p-2">
                        <LineChart className="w-4 h-4" />
                      </TabsTrigger>
                      <TabsTrigger value="pie" className="p-2">
                        <PieChart className="w-4 h-4" />
                      </TabsTrigger>
                    </TabsList>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <TabsContent value="radar" className="mt-0">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={testStats}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="test" tick={{ fontSize: 12 }} />
                          <PolarRadiusAxis angle={0} domain={[0, 100]} tickCount={5} tick={{ fontSize: 10 }} />
                          <Radar
                            name="Performance"
                            dataKey="score"
                            stroke="#3B82F6"
                            fill="#3B82F6"
                            fillOpacity={0.3}
                            strokeWidth={2}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </TabsContent>

                  <TabsContent value="bar" className="mt-0">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsBarChart data={monthlyProgress}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Bar dataKey="points" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                        </RechartsBarChart>
                      </ResponsiveContainer>
                    </div>
                  </TabsContent>

                  <TabsContent value="line" className="mt-0">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsLineChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Line 
                            type="monotone" 
                            dataKey="points" 
                            stroke="#3B82F6" 
                            strokeWidth={3}
                            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, fill: '#3B82F6' }}
                          />
                        </RechartsLineChart>
                      </ResponsiveContainer>
                    </div>
                  </TabsContent>

                  <TabsContent value="pie" className="mt-0">
                    <div className="h-64 flex items-center">
                      <ResponsiveContainer width="60%" height="100%">
                        <RechartsPieChart>
                          <Pie
                            data={testDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {testDistribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </RechartsPieChart>
                      </ResponsiveContainer>
                      <div className="flex-1 space-y-2">
                        {testDistribution.map((item, index) => (
                          <div key={index} className="flex items-center space-x-2 text-sm">
                            <div 
                              className="w-3 h-3 rounded-full" 
                              style={{ backgroundColor: item.color }}
                            ></div>
                            <span className="text-gray-700">{item.name}</span>
                            <span className="text-gray-500">{item.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </CardContent>
              </Card>
            </Tabs>
          </motion.div>

          {/* Progress Bars */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Test Proficiency</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Shuttle Run</span>
                      <span>85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Vertical Jump</span>
                      <span>72%</span>
                    </div>
                    <Progress value={72} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Push-ups</span>
                      <span>91%</span>
                    </div>
                    <Progress value={91} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Sit-ups</span>
                      <span>78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3">
          <div className="flex items-center justify-around">
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('home')}
            >
              <Home className="w-7 h-7" />
              <span className="text-xs">Home</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('leaderboard')}
            >
              <Trophy className="w-7 h-7" />
              <span className="text-xs">Ranking</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-gray-500"
              onClick={() => navigateToScreen('messages')}
            >
              <MessageCircle className="w-7 h-7" />
              <span className="text-xs">Messages</span>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex-col h-16 space-y-1 text-blue-600"
              onClick={() => navigateToScreen('profile')}
            >
              <User className="w-7 h-7" />
              <span className="text-xs">Profile</span>
            </Button>
          </div>
        </div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'settings') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigateToScreen('home')}
              className="w-10 h-10 p-0"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </Button>
            <h1 className="text-xl text-gray-900">Settings</h1>
          </div>
        </motion.div>

        {/* Settings Content */}
        <motion.div 
          className="px-6 py-6 space-y-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {/* Account Settings */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Account</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded-lg transition-colors"
                  onClick={() => navigateToScreen('edit-profile')}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Edit className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Edit Profile</div>
                      <div className="text-xs text-gray-500">Update your personal information</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                
                <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Privacy & Security</div>
                      <div className="text-xs text-gray-500">Manage your privacy settings</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* App Preferences */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <span>Preferences</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Bell className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Notifications</div>
                      <div className="text-xs text-gray-500">Manage notification preferences</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                
                <div 
                  className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded-lg transition-colors"
                  onClick={() => navigateToScreen('theme-settings')}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <Palette className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Appearance</div>
                      <div className="text-xs text-gray-500">Dark mode, theme settings</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Globe className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Language</div>
                      <div className="text-xs text-gray-500">English (India)</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Help & Support */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5" />
                  <span>Help & Support</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <HelpCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Help Center</div>
                      <div className="text-xs text-gray-500">FAQs and guides</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">Contact Support</div>
                      <div className="text-xs text-gray-500">Get help from our team</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Logout */}
          <motion.div variants={fadeInUp}>
            <Card className="border-red-200">
              <CardContent className="p-4">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => navigateToScreen('onboarding')}
                >
                  <LogOut className="w-5 h-5 mr-3" />
                  Sign Out
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'notifications') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigateToScreen('home')}
                className="w-10 h-10 p-0"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </Button>
              <h1 className="text-xl text-gray-900">Notifications</h1>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600">
              Mark all read
            </Button>
          </div>
        </motion.div>

        {/* Notifications List */}
        <motion.div 
          className="px-6 py-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <div className="space-y-4">
            <motion.div variants={fadeInUp}>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Trophy className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm text-gray-900">New Achievement Unlocked!</h3>
                        <span className="text-xs text-gray-500">5m ago</span>
                      </div>
                      <p className="text-sm text-gray-600">You've earned the "Consistency Champion" badge for completing 7 days in a row!</p>
                      <Badge className="bg-blue-100 text-blue-800 text-xs mt-2">
                        Achievement
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm text-gray-900">Rank Improvement</h3>
                        <span className="text-xs text-gray-500">2h ago</span>
                      </div>
                      <p className="text-sm text-gray-600">Congratulations! You've moved up 5 positions to rank #{user.rank}.</p>
                      <Badge className="bg-green-100 text-green-800 text-xs mt-2">
                        Rank Update
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm text-gray-900">Challenge Request</h3>
                        <span className="text-xs text-gray-500">1d ago</span>
                      </div>
                      <p className="text-sm text-gray-600">Arjun Patel has challenged you to a Shuttle Run competition!</p>
                      <div className="flex space-x-2 mt-3">
                        <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                          Accept
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs">
                          Decline
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bell className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm text-gray-900">Test Reminder</h3>
                        <span className="text-xs text-gray-500">2d ago</span>
                      </div>
                      <p className="text-sm text-gray-600">Don't forget to complete your weekly fitness assessment!</p>
                      <Badge variant="outline" className="text-xs mt-2">
                        Reminder
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm text-gray-900">SAI Selection Alert</h3>
                        <span className="text-xs text-gray-500">3d ago</span>
                      </div>
                      <p className="text-sm text-gray-600">You're now eligible for the SAI talent hunt program based on your recent performance!</p>
                      <Badge className="bg-yellow-100 text-yellow-800 text-xs mt-2">
                        SAI Alert
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Empty State */}
          <motion.div 
            className="text-center py-12"
            variants={fadeInUp}
          >
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg text-gray-600 mb-2">You're all caught up!</h3>
            <p className="text-gray-500 text-sm">New notifications will appear here</p>
          </motion.div>
        </motion.div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'chat') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Chat Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigateToScreen('messages')}
              className="w-10 h-10 p-0"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </Button>
            <div className="flex items-center space-x-3">
              <div className="relative">
                {selectedChatUser?.isOfficial ? (
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <img src={saiLogo} alt="SAI" className="w-5 h-5" />
                  </div>
                ) : (
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-green-500 text-white">
                      {selectedChatUser?.avatar || 'U'}
                    </AvatarFallback>
                  </Avatar>
                )}
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border border-white rounded-full"></div>
              </div>
              <div>
                <h3 className="text-sm text-gray-900 flex items-center">
                  {selectedChatUser?.name || 'User'}
                  {selectedChatUser?.isOfficial && (
                    <Badge className="ml-2 bg-blue-100 text-blue-800 text-xs">Official</Badge>
                  )}
                </h3>
                <span className="text-xs text-green-600">Online</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-10 h-10 p-0">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </motion.div>

        {/* Chat Messages */}
        <motion.div 
          className="flex-1 p-6 space-y-4 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {/* Other user message */}
          <div className="flex items-start space-x-2">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-green-500 text-white text-xs">
                {selectedChatUser?.avatar || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs shadow-sm">
              <p className="text-sm text-gray-900">Great job on your shuttle run! Want to challenge me?</p>
              <span className="text-xs text-gray-500 mt-1">2h ago</span>
            </div>
          </div>

          {/* User message */}
          <div className="flex items-start space-x-2 justify-end">
            <div className="bg-blue-600 rounded-2xl rounded-tr-sm px-4 py-3 max-w-xs text-white">
              <p className="text-sm">Thanks! I'm always up for a challenge. When do you want to race?</p>
              <span className="text-xs text-blue-200 mt-1">1h ago</span>
            </div>
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-blue-500 text-white text-xs">
                {user.name ? user.name.split(' ').map(n => n[0]).join('') : 'ME'}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Other user message */}
          <div className="flex items-start space-x-2">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-green-500 text-white text-xs">
                {selectedChatUser?.avatar || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs shadow-sm">
              <p className="text-sm text-gray-900">How about this weekend? We can do a 100m sprint challenge!</p>
              <span className="text-xs text-gray-500 mt-1">30m ago</span>
            </div>
          </div>

          {/* Challenge Card */}
          <div className="flex justify-center my-6">
            <Card className="bg-orange-50 border-orange-200 max-w-sm">
              <CardContent className="p-4 text-center">
                <Trophy className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <h4 className="text-sm text-gray-900 mb-1">Challenge Invitation</h4>
                <p className="text-xs text-gray-600 mb-3">100m Sprint Race</p>
                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                    Accept
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    Decline
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Chat Input */}
        <motion.div 
          className="bg-white border-t border-gray-100 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="w-10 h-10 p-0 text-gray-400">
              <Image className="w-5 h-5" />
            </Button>
            <div className="flex-1 relative">
              <Input 
                placeholder="Type a message..."
                className="h-12 rounded-full pr-12 border-gray-200"
              />
              <Button variant="ghost" size="sm" className="absolute right-1 top-1 w-10 h-10 p-0 text-gray-400">
                <Smile className="w-5 h-5" />
              </Button>
            </div>
            <Button size="sm" className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 p-0">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (currentScreen === 'challenge-tracking') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigateToScreen('messages')}
                className="w-10 h-10 p-0"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </Button>
              <h1 className="text-xl text-gray-900">My Challenges</h1>
            </div>
            <Button 
              onClick={() => navigateToScreen('challenges')}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-2"
            >
              <Users className="w-4 h-4 mr-2" />
              New Challenge
            </Button>
          </div>
        </motion.div>

        {/* Challenge List */}
        <motion.div 
          className="px-6 py-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <div className="space-y-4">
            {challenges.map((challenge, index) => (
              <motion.div
                key={challenge.id}
                variants={fadeInUp}
                custom={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className={`cursor-pointer hover:shadow-md transition-all ${
                    challenge.status === 'pending' ? 'border-orange-200 bg-orange-50' :
                    challenge.status === 'accepted' ? 'border-blue-200 bg-blue-50' :
                    'border-gray-200'
                  }`}
                  onClick={() => {
                    if (challenge.status === 'pending') {
                      // Accept challenge and redirect to test
                      setChallenges(prev => prev.map(c => 
                        c.id === challenge.id ? { ...c, status: 'accepted' } : c
                      ));
                      navigateToScreen('test-selection');
                    } else if (challenge.status === 'accepted') {
                      navigateToScreen('test-selection');
                    }
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-blue-500 text-white">
                            {challenge.challengerAvatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="text-sm text-gray-900">{challenge.challenger}</h3>
                            <Badge 
                              variant={
                                challenge.status === 'pending' ? 'default' :
                                challenge.status === 'accepted' ? 'secondary' :
                                'outline'
                              }
                              className="text-xs"
                            >
                              {challenge.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">{challenge.testType} Challenge</p>
                          <div className="flex items-center space-x-4 mt-1">
                            <div className="flex items-center space-x-1 text-xs text-gray-500">
                              <Clock className="w-3 h-3" />
                              <span>{challenge.timeLimit}</span>
                            </div>
                            <div className="flex items-center space-x-1 text-xs text-gray-500">
                              <Trophy className="w-3 h-3" />
                              <span>{challenge.reward}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {challenge.status === 'pending' && (
                          <div className="flex space-x-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-xs">
                              Accept
                            </Button>
                            <Button size="sm" variant="outline" className="text-xs">
                              Decline
                            </Button>
                          </div>
                        )}
                        {challenge.status === 'accepted' && (
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-xs">
                            Start Test
                          </Button>
                        )}
                        {challenge.status === 'completed' && (
                          <div className="flex items-center space-x-1 text-green-600">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-xs">Completed</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {challenges.length === 0 && (
            <motion.div 
              className="text-center py-12"
              variants={fadeInUp}
            >
              <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg text-gray-600 mb-2">No Active Challenges</h3>
              <p className="text-gray-500 text-sm mb-6">Challenge other athletes to boost your ranking</p>
              <Button 
                onClick={() => navigateToScreen('challenges')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Create Challenge
              </Button>
            </motion.div>
          )}
        </motion.div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'tournaments') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigateToScreen('home')}
              className="w-10 h-10 p-0"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </Button>
            <h1 className="text-xl text-gray-900">Tournaments</h1>
          </div>
        </motion.div>

        {/* Tournaments List */}
        <motion.div 
          className="px-6 py-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <div className="space-y-4">
            {upcomingTournaments.map((tournament, index) => (
              <motion.div
                key={tournament.id}
                variants={fadeInUp}
                custom={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="cursor-pointer hover:shadow-md transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-lg text-gray-900">{tournament.name}</h3>
                          <Badge 
                            variant={tournament.type === 'National' ? 'default' : tournament.type === 'State' ? 'secondary' : 'outline'}
                          >
                            {tournament.type}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{tournament.location}</span>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span>{new Date(tournament.date).toLocaleDateString('en-IN', { 
                                weekday: 'long', 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Clock className="w-4 h-4" />
                              <span>{tournament.time}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Users className="w-4 h-4" />
                            <span>{tournament.participants} athletes registered</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="ml-4 text-center">
                        <Button 
                          size="lg"
                          className={`${tournament.registrationOpen ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400'} mb-2`}
                          disabled={!tournament.registrationOpen}
                          onClick={() => {
                            if (tournament.registrationOpen) {
                              // Handle registration
                              alert(`Successfully registered for ${tournament.name}!`);
                            }
                          }}
                        >
                          {tournament.registrationOpen ? 'Register Now' : 'Registration Closed'}
                        </Button>
                        {tournament.registrationOpen && (
                          <p className="text-xs text-gray-500">Registration closes 24h before event</p>
                        )}
                      </div>
                    </div>

                    {/* Tournament Details */}
                    <div className="bg-gray-50 rounded-lg p-4 mt-4">
                      <h4 className="text-sm text-gray-900 mb-2">Event Details</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Age Group:</span>
                          <span className="text-gray-900 ml-2">16-25 years</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Entry Fee:</span>
                          <span className="text-gray-900 ml-2">₹500</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Prize Pool:</span>
                          <span className="text-gray-900 ml-2">₹50,000</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Events:</span>
                          <span className="text-gray-900 ml-2">Multiple</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'challenges') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigateToScreen('messages')}
              className="w-10 h-10 p-0"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </Button>
            <h1 className="text-xl text-gray-900">Select Opponent</h1>
          </div>
        </motion.div>

        {/* Challenge Types */}
        <motion.div 
          className="px-6 py-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeInUp}>
            <div className="mb-6">
              <h3 className="text-lg text-gray-900 mb-4">Choose Challenge Type</h3>
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-4 text-center cursor-pointer hover:shadow-md transition-shadow border-blue-200 bg-blue-50">
                  <CardContent className="p-0">
                    <Zap className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-900">Speed Test</div>
                    <div className="text-xs text-gray-500">100m Sprint</div>
                  </CardContent>
                </Card>
                <Card className="p-4 text-center cursor-pointer hover:shadow-md transition-shadow border-green-200 bg-green-50">
                  <CardContent className="p-0">
                    <Activity className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-900">Endurance</div>
                    <div className="text-xs text-gray-500">Push-ups</div>
                  </CardContent>
                </Card>
                <Card className="p-4 text-center cursor-pointer hover:shadow-md transition-shadow border-purple-200 bg-purple-50">
                  <CardContent className="p-0">
                    <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-900">Agility</div>
                    <div className="text-xs text-gray-500">Shuttle Run</div>
                  </CardContent>
                </Card>
                <Card className="p-4 text-center cursor-pointer hover:shadow-md transition-shadow border-orange-200 bg-orange-50">
                  <CardContent className="p-0">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-900">Power</div>
                    <div className="text-xs text-gray-500">Vertical Jump</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>

          {/* Available Opponents */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-lg text-gray-900 mb-4">Available Opponents</h3>
            <div className="space-y-3">
              {leaderboardData.slice(0, 6).map((opponent, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  custom={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="cursor-pointer hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <Avatar className="w-12 h-12">
                              <AvatarFallback className="bg-blue-500 text-white">
                                {opponent.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-900">{opponent.name}</div>
                            <div className="text-xs text-gray-500">Rank #{opponent.rank}</div>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="secondary" className="text-xs">{opponent.score} pts</Badge>
                              <Badge variant="outline" className="text-xs text-green-600">Online</Badge>
                            </div>
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => {
                            // Send challenge logic here
                            navigateToScreen('messages');
                          }}
                        >
                          Challenge
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'user-profile') {
    const profileUser = selectedUserProfile || leaderboardData[0];
    
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigateToScreen('leaderboard')}
                className="w-10 h-10 p-0"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </Button>
              <h1 className="text-xl text-gray-900">Athlete Profile</h1>
            </div>
            <Button 
              size="sm" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => navigateToScreen('challenges')}
            >
              Challenge
            </Button>
          </div>
        </motion.div>

        {/* Profile Content */}
        <motion.div 
          className="px-6 py-6 space-y-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {/* Profile Header */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardContent className="p-6 text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarFallback className="bg-blue-500 text-white text-2xl">
                    {profileUser?.avatar || 'U'}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl text-gray-900 mb-1">{profileUser?.name || 'Unknown Athlete'}</h2>
                <p className="text-gray-600 mb-4">{profileUser?.state}, {profileUser?.district}</p>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl text-blue-600">#{profileUser?.rank || 0}</div>
                    <div className="text-xs text-gray-500">National Rank</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-green-600">{profileUser?.score || 0}</div>
                    <div className="text-xs text-gray-500">Total Points</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-purple-600">{profileUser?.achievements || 0}</div>
                    <div className="text-xs text-gray-500">Achievements</div>
                  </div>
                </div>

                <div className="flex space-x-3 mt-6">
                  <Button 
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => {
                      setSelectedChatUser({
                        name: profileUser?.name,
                        avatar: profileUser?.avatar,
                        status: 'online'
                      });
                      navigateToScreen('chat');
                    }}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => navigateToScreen('challenges')}
                  >
                    <Trophy className="w-4 h-4 mr-2" />
                    Challenge
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Performance */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Zap className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-900">100m Sprint</div>
                        <div className="text-xs text-gray-500">2 days ago</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-900">11.8s</div>
                      <Badge className="bg-green-100 text-green-800 text-xs">Personal Best</Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <Activity className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-900">Push-ups</div>
                        <div className="text-xs text-gray-500">5 days ago</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-900">45 reps</div>
                      <Badge variant="secondary" className="text-xs">Verified</Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <Target className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-900">Shuttle Run</div>
                        <div className="text-xs text-gray-500">1 week ago</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-900">12.2s</div>
                      <Badge variant="secondary" className="text-xs">Verified</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <Medal className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <div className="text-xs text-gray-900">Speed Demon</div>
                    <div className="text-xs text-gray-500">Sub 12s Sprint</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Trophy className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <div className="text-xs text-gray-900">Consistency King</div>
                    <div className="text-xs text-gray-500">10 Days Streak</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Star className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-xs text-gray-900">Rising Star</div>
                    <div className="text-xs text-gray-500">Top 10 Ranking</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <div className="text-xs text-gray-900">All Rounder</div>
                    <div className="text-xs text-gray-500">5+ Test Types</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'edit-profile') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigateToScreen('settings')}
                className="w-10 h-10 p-0"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </Button>
              <h1 className="text-xl text-gray-900">Edit Profile</h1>
            </div>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              Save
            </Button>
          </div>
        </motion.div>

        {/* Profile Form */}
        <motion.div 
          className="px-6 py-6 space-y-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {/* Profile Picture */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardContent className="p-6 text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="bg-blue-500 text-white text-2xl">
                    {user.name ? user.name.split(' ').map(n => n[0]).join('') : 'AT'}
                  </AvatarFallback>
                </Avatar>
                <Button variant="outline" size="sm">
                  <Camera className="w-4 h-4 mr-2" />
                  Change Photo
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Basic Info */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="edit-name">Full Name</Label>
                  <Input 
                    id="edit-name" 
                    value={user.name}
                    onChange={(e) => setUser(prev => ({ ...prev, name: e.target.value }))}
                    className="h-12 rounded-xl"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-age">Age</Label>
                    <Input 
                      id="edit-age" 
                      type="number"
                      value={user.age}
                      onChange={(e) => setUser(prev => ({ ...prev, age: e.target.value }))}
                      className="h-12 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-gender">Gender</Label>
                    <select 
                      id="edit-gender"
                      value={user.gender}
                      onChange={(e) => setUser(prev => ({ ...prev, gender: e.target.value }))}
                      className="w-full h-12 px-3 rounded-xl border border-input bg-background"
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-height">Height (cm)</Label>
                    <Input 
                      id="edit-height" 
                      type="number"
                      value={user.height}
                      onChange={(e) => setUser(prev => ({ ...prev, height: e.target.value }))}
                      className="h-12 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-weight">Weight (kg)</Label>
                    <Input 
                      id="edit-weight" 
                      type="number"
                      value={user.weight}
                      onChange={(e) => setUser(prev => ({ ...prev, weight: e.target.value }))}
                      className="h-12 rounded-xl"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="edit-email">Email</Label>
                  <Input 
                    id="edit-email" 
                    type="email"
                    value={user.email}
                    onChange={(e) => setUser(prev => ({ ...prev, email: e.target.value }))}
                    className="h-12 rounded-xl"
                  />
                </div>
                
                <div>
                  <Label htmlFor="edit-phone">Phone</Label>
                  <Input 
                    id="edit-phone" 
                    type="tel"
                    value={user.phone}
                    onChange={(e) => setUser(prev => ({ ...prev, phone: e.target.value }))}
                    className="h-12 rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="edit-address">Address</Label>
                  <Input 
                    id="edit-address" 
                    value={user.address}
                    onChange={(e) => setUser(prev => ({ ...prev, address: e.target.value }))}
                    className="h-12 rounded-xl"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <div className="h-20"></div>
      </div>
    );
  }

  if (currentScreen === 'theme-settings') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <motion.div 
          className="bg-white px-6 py-4 border-b border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigateToScreen('settings')}
              className="w-10 h-10 p-0"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </Button>
            <h1 className="text-xl text-gray-900">Appearance</h1>
          </div>
        </motion.div>

        {/* Theme Settings */}
        <motion.div 
          className="px-6 py-6 space-y-6"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {/* Theme Selection */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Theme</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    !isDarkTheme ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                  }`}
                  onClick={() => setIsDarkTheme(false)}
                >
                  <div className="flex items-center space-x-3">
                    <Sun className="w-6 h-6 text-yellow-500" />
                    <div>
                      <div className="text-sm text-gray-900">Light Mode</div>
                      <div className="text-xs text-gray-500">Clean and bright interface</div>
                    </div>
                  </div>
                </div>

                <div 
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    isDarkTheme ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                  }`}
                  onClick={() => setIsDarkTheme(true)}
                >
                  <div className="flex items-center space-x-3">
                    <Moon className="w-6 h-6 text-indigo-500" />
                    <div>
                      <div className="text-sm text-gray-900">Dark Mode</div>
                      <div className="text-xs text-gray-500">Easy on the eyes</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Color Schemes */}
          <motion.div variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Accent Color</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl cursor-pointer border-4 border-blue-600"></div>
                  <div className="w-12 h-12 bg-green-500 rounded-xl cursor-pointer border-2 border-gray-200"></div>
                  <div className="w-12 h-12 bg-purple-500 rounded-xl cursor-pointer border-2 border-gray-200"></div>
                  <div className="w-12 h-12 bg-orange-500 rounded-xl cursor-pointer border-2 border-gray-200"></div>
                  <div className="w-12 h-12 bg-red-500 rounded-xl cursor-pointer border-2 border-gray-200"></div>
                  <div className="w-12 h-12 bg-pink-500 rounded-xl cursor-pointer border-2 border-gray-200"></div>
                  <div className="w-12 h-12 bg-indigo-500 rounded-xl cursor-pointer border-2 border-gray-200"></div>
                  <div className="w-12 h-12 bg-teal-500 rounded-xl cursor-pointer border-2 border-gray-200"></div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <div className="h-20"></div>
      </div>
    );
  }

  return null;
}