DROP POLICY IF EXISTS "Public can read staff usernames" ON public.staff_profiles;

CREATE FUNCTION public.get_public_staff_usernames()
RETURNS TABLE(user_id uuid, username text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT p.user_id, p.username
  FROM public.staff_profiles p
  WHERE EXISTS (
    SELECT 1 FROM public.menu_items m
    WHERE m.owner_id = p.user_id AND m.is_active
  ) OR EXISTS (
    SELECT 1 FROM public.chef_discounts d
    WHERE d.owner_id = p.user_id AND d.is_active
      AND (d.starts_at IS NULL OR d.starts_at <= now())
      AND (d.ends_at IS NULL OR d.ends_at > now())
  ) OR EXISTS (
    SELECT 1 FROM public.chef_priority_levels l
    WHERE l.owner_id = p.user_id AND l.is_active
  );
$$;
REVOKE ALL ON FUNCTION public.get_public_staff_usernames() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_staff_usernames() TO anon, authenticated, service_role;
COMMENT ON FUNCTION public.get_public_staff_usernames() IS 'Public chef identifiers and usernames only for currently advertised offerings. Full staff profiles stay protected by staff and owner policies.';