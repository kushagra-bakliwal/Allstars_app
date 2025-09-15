import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2.49.8";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Create Supabase clients
const createSupabaseClient = () => createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

const createAnonClient = () => createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_ANON_KEY')!
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-b6497cc9/health", (c) => {
  return c.json({ status: "ok" });
});

// Sign up endpoint
app.post("/make-server-b6497cc9/signup", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, phone, age, gender, height, weight, address } = body;

    if (!name || !email || !phone) {
      return c.json({ error: "Name, email, and phone are required" }, 400);
    }

    const supabase = createSupabaseClient();

    // Create user with auto-confirm since email server isn't configured
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password: `temp_${Math.random().toString(36).slice(2)}`, // Generate temporary password
      user_metadata: { name, phone },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (authError) {
      console.log('Auth creation error:', authError);
      return c.json({ error: `Authentication error during signup: ${authError.message}` }, 400);
    }

    if (!authData.user) {
      return c.json({ error: "Failed to create user" }, 400);
    }

    // Store additional user profile data
    const userProfile = {
      userId: authData.user.id,
      name,
      email,
      phone,
      age: age || '',
      gender: gender || '',
      height: height || '',
      weight: weight || '',
      address: address || '',
      rank: Math.floor(Math.random() * 500) + 100, // Random rank for demo
      points: 0,
      achievements: 0,
      testsCompleted: 0,
      createdAt: new Date().toISOString()
    };

    await kv.set(`user_profile_${authData.user.id}`, userProfile);

    return c.json({ 
      user: authData.user, 
      profile: userProfile,
      message: "User created successfully" 
    });

  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: `Server error during signup: ${error.message}` }, 500);
  }
});

// Sign in endpoint
app.post("/make-server-b6497cc9/signin", async (c) => {
  try {
    const body = await c.req.json();
    const { email } = body;

    if (!email) {
      return c.json({ error: "Email is required" }, 400);
    }

    const supabase = createAnonClient();

    // For demo purposes, we'll use magic link or passwordless signin
    // In production, you'd use password-based signin
    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false
      }
    });

    if (error) {
      console.log('Signin error:', error);
      return c.json({ error: `Authentication error during signin: ${error.message}` }, 400);
    }

    return c.json({ 
      message: "Check your email for the login link",
      data 
    });

  } catch (error) {
    console.log('Signin error:', error);
    return c.json({ error: `Server error during signin: ${error.message}` }, 500);
  }
});

// Get user profile endpoint
app.get("/make-server-b6497cc9/profile", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Authorization token required" }, 401);
    }

    const supabase = createSupabaseClient();
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (error || !user) {
      return c.json({ error: "Invalid or expired token" }, 401);
    }

    const profile = await kv.get(`user_profile_${user.id}`);
    
    if (!profile) {
      return c.json({ error: "Profile not found" }, 404);
    }

    return c.json({ profile });

  } catch (error) {
    console.log('Profile fetch error:', error);
    return c.json({ error: `Server error fetching profile: ${error.message}` }, 500);
  }
});

// Update user profile endpoint
app.put("/make-server-b6497cc9/profile", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Authorization token required" }, 401);
    }

    const supabase = createSupabaseClient();
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (error || !user) {
      return c.json({ error: "Invalid or expired token" }, 401);
    }

    const body = await c.req.json();
    const existingProfile = await kv.get(`user_profile_${user.id}`);
    
    if (!existingProfile) {
      return c.json({ error: "Profile not found" }, 404);
    }

    const updatedProfile = {
      ...existingProfile,
      ...body,
      userId: user.id, // Ensure userId stays constant
      updatedAt: new Date().toISOString()
    };

    await kv.set(`user_profile_${user.id}`, updatedProfile);

    return c.json({ profile: updatedProfile });

  } catch (error) {
    console.log('Profile update error:', error);
    return c.json({ error: `Server error updating profile: ${error.message}` }, 500);
  }
});

// Submit test results endpoint
app.post("/make-server-b6497cc9/test-results", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: "Authorization token required" }, 401);
    }

    const supabase = createSupabaseClient();
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (error || !user) {
      return c.json({ error: "Invalid or expired token" }, 401);
    }

    const body = await c.req.json();
    const { testName, score, reps, formScore, duration } = body;

    const testResult = {
      userId: user.id,
      testName,
      score,
      reps,
      formScore,
      duration,
      verified: false,
      timestamp: new Date().toISOString(),
      points: Math.floor(Math.random() * 100) + 20 // Random points for demo
    };

    // Store test result
    const testId = `test_${user.id}_${Date.now()}`;
    await kv.set(testId, testResult);

    // Update user profile with new stats
    const profile = await kv.get(`user_profile_${user.id}`);
    if (profile) {
      profile.testsCompleted += 1;
      profile.points += testResult.points;
      
      // Improve rank slightly (demo logic)
      if (profile.rank > 1) {
        profile.rank = Math.max(1, profile.rank - Math.floor(Math.random() * 5) + 1);
      }

      await kv.set(`user_profile_${user.id}`, profile);
    }

    return c.json({ 
      testResult,
      message: "Test result submitted successfully" 
    });

  } catch (error) {
    console.log('Test result submission error:', error);
    return c.json({ error: `Server error submitting test result: ${error.message}` }, 500);
  }
});

// Get leaderboard endpoint
app.get("/make-server-b6497cc9/leaderboard", async (c) => {
  try {
    // Get all user profiles
    const profiles = await kv.getByPrefix('user_profile_');
    
    // Sort by points (descending) and assign ranks
    const sortedProfiles = profiles
      .filter(profile => profile && profile.points !== undefined)
      .sort((a, b) => b.points - a.points)
      .map((profile, index) => ({
        ...profile,
        rank: index + 1
      }))
      .slice(0, 50); // Top 50

    return c.json({ leaderboard: sortedProfiles });

  } catch (error) {
    console.log('Leaderboard fetch error:', error);
    return c.json({ error: `Server error fetching leaderboard: ${error.message}` }, 500);
  }
});

Deno.serve(app.fetch);