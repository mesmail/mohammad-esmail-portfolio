// Supabase Edge Function: create a Stripe Checkout Session for the Pro plan.
// The caller must be authenticated (JWT) and own the site `slug`.
//
// Deploy:  supabase functions deploy stripe-checkout
// Secrets: STRIPE_SECRET_KEY, STRIPE_PRICE_PRO, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
import Stripe from 'https://esm.sh/stripe@16.12.0?target=deno';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
  apiVersion: '2024-06-20',
  httpClient: Stripe.createFetchHttpClient(),
});

const admin = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const { slug, returnUrl } = await req.json();
    if (!slug) return json({ error: 'Missing slug' }, 400);

    // Identify the caller from the forwarded JWT.
    const authClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } } },
    );
    const { data: { user } } = await authClient.auth.getUser();
    if (!user) return json({ error: 'Unauthorized' }, 401);

    // Verify ownership of the site.
    const { data: site } = await admin
      .from('sites').select('*').eq('slug', slug).single();
    if (!site || site.owner !== user.id) return json({ error: 'Forbidden' }, 403);

    // Reuse or create the Stripe customer.
    let customerId = site.stripe_customer_id as string | null;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email ?? undefined,
        metadata: { site_slug: slug, site_id: site.id },
      });
      customerId = customer.id;
      await admin.from('sites').update({ stripe_customer_id: customerId }).eq('id', site.id);
    }

    const base = returnUrl || `https://${slug}.${Deno.env.get('APP_ROOT_DOMAIN') ?? 'example.com'}/admin/billing`;
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer: customerId,
      line_items: [{ price: Deno.env.get('STRIPE_PRICE_PRO') ?? '', quantity: 1 }],
      success_url: `${base}?status=success`,
      cancel_url: `${base}?status=cancelled`,
      allow_promotion_codes: true,
      metadata: { site_slug: slug },
    });

    return json({ url: session.url });
  } catch (err) {
    return json({ error: (err as Error).message }, 500);
  }
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}
