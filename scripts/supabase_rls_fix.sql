-- COMPREHENSIVE RLS FIX FOR ALPHA AI
-- This script fixes both DELETE and UPDATE (rename) permissions
-- Run this in your Supabase SQL Editor

-- === CHAT TABLES ===

-- Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Enable delete for users based on user_id" ON "public"."app_845ce27aff_chats";
DROP POLICY IF EXISTS "Enable update for users based on user_id" ON "public"."app_845ce27aff_chats";

-- Create DELETE policy for Chat History
CREATE POLICY "Enable delete for users based on user_id"
ON "public"."app_845ce27aff_chats"
AS PERMISSIVE
FOR DELETE
TO public
USING ((auth.uid() = user_id));

-- Create UPDATE policy for Chat History (for rename)
CREATE POLICY "Enable update for users based on user_id"
ON "public"."app_845ce27aff_chats"
AS PERMISSIVE
FOR UPDATE
TO public
USING ((auth.uid() = user_id))
WITH CHECK ((auth.uid() = user_id));

-- === JARVIS TABLES ===

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Enable delete for users based on user_id" ON "public"."app_845ce27aff_jarvis_runs";
DROP POLICY IF EXISTS "Enable update for users based on user_id" ON "public"."app_845ce27aff_jarvis_runs";

-- Create DELETE policy for JARVIS Runs
CREATE POLICY "Enable delete for users based on user_id"
ON "public"."app_845ce27aff_jarvis_runs"
AS PERMISSIVE
FOR DELETE
TO public
USING ((auth.uid() = user_id));

-- Create UPDATE policy for JARVIS Runs (for rename)
CREATE POLICY "Enable update for users based on user_id"
ON "public"."app_845ce27aff_jarvis_runs"
AS PERMISSIVE
FOR UPDATE
TO public
USING ((auth.uid() = user_id))
WITH CHECK ((auth.uid() = user_id));

-- === ENSURE RLS IS ENABLED ===
ALTER TABLE "public"."app_845ce27aff_chats" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public"."app_845ce27aff_jarvis_runs" ENABLE ROW LEVEL SECURITY;
