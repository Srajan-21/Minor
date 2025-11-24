const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../src/data/restaurants.js');
const tempPath = path.join(__dirname, 'temp_restaurants.cjs');
const outputPath = path.join(__dirname, '../supabase_seed.sql');

try {
  let content = fs.readFileSync(dataPath, 'utf8');
  
  // Replace export default with module.exports
  content = content.replace('export default restaurants;', 'module.exports = restaurants;');
  
  fs.writeFileSync(tempPath, content);
  
  const restaurants = require(tempPath);
  console.log(`Loaded ${restaurants.length} restaurants.`);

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

  const values = restaurants.map((r, index) => {
    try {
      console.log(`Processing restaurant ${index}: ${r.name}`);
      const menuJson = JSON.stringify(r.menu || []).replace(/'/g, "''"); 
      const name = (r.name || '').replace(/'/g, "''");
      const cuisine = (r.cuisine || '').replace(/'/g, "''");
      const delivery_time = (r.delivery_time || '').replace(/'/g, "''");
      const location = (r.location || '').replace(/'/g, "''");
      const email = (r.email || '').replace(/'/g, "''");
      const image_url = (r.image_url || '').replace(/'/g, "''");

      return `('${r.id}', '${name}', '${cuisine}', ${r.rating || 0}, '${delivery_time}', '${location}', '${email}', '${image_url}', '${menuJson}'::jsonb)`;
    } catch (e) {
      console.error(`Error processing restaurant ${index}`, e);
      throw e;
    }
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
  
  // Clean up
  if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);

} catch (err) {
  console.error('Error generating SQL:', err);
}
