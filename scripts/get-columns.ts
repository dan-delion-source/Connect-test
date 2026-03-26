import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

async function getColumns() {
    const tables = ['bookmarks', 'notifications'];
    console.log('--- Table Schema Details ---');
    for (const table of tables) {
        const { data, error } = await supabase.rpc('get_table_columns', { table_name_input: table });
        if (error) {
            // Fallback if RPC doesn't exist: try to select one row
            const { data: sample, error: selectError } = await supabase.from(table).select('*').limit(1);
            if (selectError) {
                console.log(`❌ Table '${table}': Could not reach (${selectError.message})`);
            } else {
                console.log(`✅ Table '${table}' Columns:`, Object.keys(sample[0] || {}).join(', ') || '(Empty table)');
            }
        } else {
            console.log(`✅ Table '${table}' Columns:`, data.map((c: any) => c.column_name).join(', '));
        }
    }
}

getColumns();
