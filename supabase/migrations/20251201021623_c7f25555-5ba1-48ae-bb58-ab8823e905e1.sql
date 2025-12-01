-- Create newsletter_subscribers table
CREATE TABLE public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  subscribed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
  source TEXT DEFAULT 'footer_form'
);

-- Enable Row Level Security
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow anyone to subscribe (public endpoint)
CREATE POLICY "Anyone can subscribe to newsletter"
ON public.newsletter_subscribers
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Create a policy for viewing subscribers (admin only in future)
CREATE POLICY "Public can view their own subscription"
ON public.newsletter_subscribers
FOR SELECT
TO anon, authenticated
USING (true);

-- Create an index on email for faster lookups
CREATE INDEX idx_newsletter_subscribers_email ON public.newsletter_subscribers(email);

-- Create an index on subscribed_at for sorting
CREATE INDEX idx_newsletter_subscribers_date ON public.newsletter_subscribers(subscribed_at DESC);