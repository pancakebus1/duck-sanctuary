// Supabase Edge Function for the WEB version. Stripe Checkout offers Apple Pay on supported devices.
// Not for use inside the iPhone or Android app: those use store in-app purchase.
import Stripe from 'npm:stripe@17';
import { createClient } from 'npm:@supabase/supabase-js@2';
const PACKS: Record<string, { eggs: number; cents: number }> = { small: { eggs: 50, cents: 199 }, big: { eggs: 300, cents: 899 } };
Deno.serve(async (req) => {
  if (Deno.env.get('PAYMENTS_ON') !== 'yes') return new Response('Payments are off', { status: 503 });
  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!);
  const { data } = await db.auth.getUser((req.headers.get('Authorization') ?? '').replace('Bearer ', ''));
  const { pack } = await req.json();
  if (!data.user || !PACKS[pack]) return new Response('Not allowed', { status: 401 });
  const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!);
  const site = Deno.env.get('SITE_URL')!;
  const session = await stripe.checkout.sessions.create({
    mode: 'payment', client_reference_id: data.user.id, metadata: { eggs: String(PACKS[pack].eggs) },
    line_items: [{ quantity: 1, price_data: { currency: 'usd', unit_amount: PACKS[pack].cents, product_data: { name: `${PACKS[pack].eggs} Golden Eggs` } } }],
    success_url: site + '?paid=1', cancel_url: site,
  });
  return Response.json({ url: session.url }, { headers: { 'Access-Control-Allow-Origin': new URL(site).origin } });
});
// To connect the game: handle the browser's OPTIONS request, then send the player to `url`.
