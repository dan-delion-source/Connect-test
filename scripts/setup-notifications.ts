import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

async function setupNotifications() {
    console.log('--- Setting up Notifications Table ---');

    const sql = `
    -- Create notifications table
    CREATE TABLE IF NOT EXISTS public.notifications (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
        type TEXT NOT NULL, -- 'like', 'comment', 'follow', 'chat'
        actor_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
        target_id UUID, -- post_id or comment_id or chat_id
        is_read BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
    );

    -- Enable RLS
    ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

    -- RLS Policies
    DROP POLICY IF EXISTS "Users can view their own notifications" ON public.notifications;
    CREATE POLICY "Users can view their own notifications" ON public.notifications
        FOR SELECT USING (auth.uid() = user_id);

    DROP POLICY IF EXISTS "Users can update their own notifications" ON public.notifications;
    CREATE POLICY "Users can update their own notifications" ON public.notifications
        FOR UPDATE USING (auth.uid() = user_id);
    `;

    // Since we don't have a direct SQL execution RPC, we'll try to check if it exists first
    // Actually, we can use the supabase.rpc('exec_sql', { sql_query: sql }) if the user enabled it.
    // If not, we have to ask the user or use a workaround.
    // Let's try to see if we can use a simpler approach or just notify the user if we can't.

    console.log('Please execute the following SQL in your Supabase SQL Editor:');
    console.log(sql);
}

setupNotifications();
