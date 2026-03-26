import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

async function checkTables() {
    const tables = ['users', 'posts', 'comments', 'likes', 'follows', 'bookmarks', 'notifications'];
    console.log('--- Database Table Diagnostics ---');
    for (const table of tables) {
        const { error } = await supabase.from(table).select('count', { count: 'exact', head: true });
        if (error) {
            console.log(`❌ Table '${table}': NOT FOUND or Error (${error.message})`);
        } else {
            console.log(`✅ Table '${table}': EXISTS`);
        }
    }
}

checkTables();
