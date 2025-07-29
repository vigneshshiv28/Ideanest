import "jsr:@supabase/functions-js/edge-runtime.d.ts"

Deno.serve(async (req) => {
  const { event } = await req.json()
  const { id, email, user_metadata } = event.user

  const name = user_metadata?.full_name || 'Anonymous'

  const res = await fetch(`${Deno.env.get("SUPABASE_URL")}/rest/v1/users`, {
    method: 'POST',
    headers: {
      'apikey': Deno.env.get("SUPABASE_ANON_KEY")!,
      'Authorization': `Bearer ${Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify({
      id,
      email,
      name
    })
  })

  if (!res.ok) {
    console.error('Failed to insert user:', await res.text())
    return new Response('Insert failed', { status: 500 })
  }

  return new Response('User inserted successfully', { status: 200 })
})
