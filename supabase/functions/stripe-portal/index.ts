// Supabase Edge Function: open the Stripe Billing Portal for a site's owner.
// Deploy:  supabase functions deploy stripe-portal
// Secrets: STRIPE_SECRET_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_ANON_KEY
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

    const authClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } } },
    );
    const { data: { user } } = await authClient.auth.getUser();
    if (!user) return json({ error: 'Unauthorized' }, 401);

    const { data: site } = await admin
      .from('sites').select('*').eq('slug', slug).single();
    if (!site || site.owner !== user.id) return json({ error: 'Forbidden' }, 403);
    if (!site.stripe_customer_id) return json({ error: 'No billing account yet' }, 400);

    const session = await stripe.billingPortal.sessions.create({
      customer: site.stripe_customer_id,
      return_url: returnUrl || `https://${slug}.${Deno.env.get('APP_ROOT_DOMAIN') ?? 'example.com'}/admin/billing`,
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
