import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes('neon') ? { rejectUnauthorized: false } : false,
});

async function migrate() {
  try {
    console.log('🔧 إضافة حقل has_seen_onboarding...');
    
    await pool.query(`
      ALTER TABLE user_stats 
      ADD COLUMN IF NOT EXISTS has_seen_onboarding BOOLEAN DEFAULT false NOT NULL
    `);
    
    console.log('✅ تم إضافة الحقل بنجاح!');
    process.exit(0);
  } catch (error) {
    console.error('❌ خطأ:', error);
    process.exit(1);
  }
}

migrate();
