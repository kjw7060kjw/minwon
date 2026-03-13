
-- Allow anyone to look up a profile's email by username (needed for login)
CREATE POLICY "Anyone can read username and email"
  ON public.profiles FOR SELECT
  USING (true);

-- Drop the restrictive policy since we now have a permissive one
DROP POLICY "Users can view own profile" ON public.profiles;
