# Supabase Setup for User Profile

To enable the User Profile feature to work correctly with your specific table structure, please run the following SQL in your Supabase SQL Editor.

## 1. Open Supabase SQL Editor
Go to your [Supabase Dashboard](https://supabase.com/dashboard), select your project, and click on the **SQL Editor** icon in the left sidebar.

## 2. Run the following SQL
Copy and paste the following SQL code into the editor and click **Run**.

```sql
-- Create the users table if it doesn't exist (matching your schema)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  email TEXT,
  phone TEXT,
  gender TEXT,
  address TEXT,
  dob DATE,
  "Order_History" JSONB DEFAULT '[]'::jsonb
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Policy: Allow users to view their own profile
CREATE POLICY "Allow individual users to view their own profile"
ON public.users
FOR SELECT
USING (auth.uid() = id);

-- Policy: Allow users to update their own profile
CREATE POLICY "Allow individual users to update their own profile"
ON public.users
FOR UPDATE
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- Policy: Allow users to insert their own profile (needed for the first save)
CREATE POLICY "Allow individual users to insert their own profile"
ON public.users
FOR INSERT
WITH CHECK (auth.uid() = id);
```

## 3. Verify
After running the script, try updating your profile again in the TasteMate app.
