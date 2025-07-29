// Check your Supabase configuration
console.log('🔧 Supabase Configuration Checker');
console.log('=====================================');

// Check if environment variables are set
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('\n📋 Environment Variables:');
console.log('NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl ? '✅ Set' : '❌ Missing');
console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', supabaseKey ? '✅ Set' : '❌ Missing');

if (supabaseUrl) {
  // Extract project reference from URL
  const projectRef = supabaseUrl.match(/https:\/\/([^.]+)\.supabase\.co/)?.[1];
  
  console.log('\n🔗 Redirect URIs to configure in Google Cloud Console:');
  console.log('=====================================================');
  console.log(`1. https://${projectRef}.supabase.co/auth/v1/callback`);
  console.log('2. http://localhost:3001/auth/callback');
  
  console.log('\n🔗 Redirect URIs to configure in Supabase Dashboard:');
  console.log('===================================================');
  console.log('Site URL: http://localhost:3001');
  console.log('Redirect URLs:');
  console.log('- http://localhost:3001/auth/callback');
  
  console.log('\n📝 Steps to fix the error:');
  console.log('==========================');
  console.log('1. Go to Google Cloud Console → APIs & Services → Credentials');
  console.log('2. Edit your OAuth 2.0 Client ID');
  console.log('3. Add the redirect URIs listed above');
  console.log('4. Go to Supabase Dashboard → Authentication → URL Configuration');
  console.log('5. Set Site URL and Redirect URLs as shown above');
  console.log('6. Restart your development server');
}

console.log('\n💡 If you need help, check the AUTHENTICATION_SETUP.md file'); 