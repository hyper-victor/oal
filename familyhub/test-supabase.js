// Test Supabase connection
const { createClient } = require('@supabase/supabase-js')

// Replace with your actual values
const supabaseUrl = 'https://your-project-id.supabase.co'
const supabaseKey = 'your-anon-key'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  try {
    console.log('Testing Supabase connection...')
    
    // Test basic connection
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .limit(1)
    
    if (error) {
      console.error('❌ Error:', error.message)
    } else {
      console.log('✅ Connection successful!')
      console.log('📊 Data:', data)
    }
  } catch (err) {
    console.error('❌ Connection failed:', err.message)
  }
}

testConnection()
