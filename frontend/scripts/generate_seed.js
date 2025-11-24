const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../src/data/restaurants.js');
const outputPath = path.join(__dirname, '../supabase_seed.sql');

try {
  let content = fs.readFileSync(dataPath, 'utf8');
  
  // Extract the array
  const match = content.match(/const restaurants = (\[[\s\S]*?\]);?\s*export default/);
  
  if (!match) {
    console.error('Could not find restaurants array in file.');
    process.exit(1);
  }

  // Evaluate the array string to get the object
  // Using eval is safe here because we know the source is our own data file
  const restaurants = eval(match[1]);

  let sql = `-- Create restaurants table
CREATE TABLE IF NOT EXISTS public.restaurants (
  id text PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  name text NOT NULL,
  cuisine text,
  rating numeric,
  delivery_time text,
  location text,
  email text UNIQUE,
  image_url text,
  menu jsonb,
  user_id uuid REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE public.restaurants ENABLE ROW LEVEL SECURITY;

-- Policies
DROP POLICY IF EXISTS "Enable read access for all users" ON public.restaurants;
CREATE POLICY "Enable read access for all users" ON public.restaurants FOR SELECT USING (true);

DROP POLICY IF EXISTS "Enable update for owners" ON public.restaurants;
CREATE POLICY "Enable update for owners" ON public.restaurants FOR UPDATE USING (auth.uid() = user_id);

-- Trigger to link user on signup
CREATE OR REPLACE FUNCTION public.link_restaurant_on_signup()
RETURNS trigger AS $$
BEGIN
  UPDATE public.restaurants
  SET user_id = NEW.id
  WHERE email = NEW.email;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created_link_restaurant ON auth.users;
CREATE TRIGGER on_auth_user_created_link_restaurant
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.link_restaurant_on_signup();

-- Insert Data
INSERT INTO public.restaurants (id, name, cuisine, rating, delivery_time, location, email, image_url, menu)
VALUES
`;

  const values = restaurants.map(r => {
    const menuJson = JSON.stringify(r.menu).replace(/'/g, "''"); // Escape single quotes for SQL
    const name = r.name.replace(/'/g, "''");
    const cuisine = r.cuisine.replace(/'/g, "''");
    const delivery_time = r.delivery_time.replace(/'/g, "''");
    const location = r.location.replace(/'/g, "''");
    const email = r.email.replace(/'/g, "''");
    // image_url might be huge, but we include it.
    const image_url = r.image_url.replace(/'/g, "''");

    return `('${r.id}', '${name}', '${cuisine}', ${r.rating}, '${delivery_time}', '${location}', '${email}', '${image_url}', '${menuJson}'::jsonb)`;
  });

  sql += values.join(',\n');
  
  sql += `
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  cuisine = EXCLUDED.cuisine,
  rating = EXCLUDED.rating,
  delivery_time = EXCLUDED.delivery_time,
  location = EXCLUDED.location,
  email = EXCLUDED.email,
  image_url = EXCLUDED.image_url,
  menu = EXCLUDED.menu;
`;

  fs.writeFileSync(outputPath, sql);
  console.log(`SQL seed file generated at ${outputPath}`);

} catch (err) {
  console.error('Error generating SQL:', err);
}
