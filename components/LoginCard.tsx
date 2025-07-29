import { createClient } from "@/lib/supabase";

export default function LoginCard() {
  const signInWithGoogle = async () => {
    const { error } = await createClient().auth.signInWithOAuth({
        provider: 'google',
    })
    if (error) console.error('Error: ', error.message)
  }

  return (
    <button onClick={signInWithGoogle}>
      Sign in with Google
    </button>
  )
}