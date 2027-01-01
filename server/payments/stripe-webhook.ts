// Stripe calls this after payment. Only a correctly signed message can add eggs.
import Stripe from 'npm:stripe@17';
import { createClient } from 'npm:@supabase/supabase-js@2';
const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!);
Deno.serve(async (req) => {
  let event;
  try {
    event = await stripe.webhooks.constructEventAsync(await req.text(), req.headers.get('stripe-signature')!, Deno.env.get('STRIPE_WEBHOOK_SECRET')!);
  } catch { return new Response('Bad signature', { status: 400 }); }
  if (event.type === 'checkout.session.completed' && event.data.object.payment_status === 'paid') {
    const s = event.data.object;
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { error } = await db.rpc('credit', { pid: s.id, who: s.client_reference_id, n: Number(s.metadata!.eggs), src: 'stripe' });
    if (error) return new Response('Try again', { status: 500 });
  }
  return new Response('ok');
});
