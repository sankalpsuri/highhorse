-- ============================================================
-- public.location_leads — lead capture for all Services × Location pages
-- (SEO, Voice SEO, Content Marketing, AEO/GEO, Shopping Ads,
--  Search Ads, PPC, Visual Ads, Retargeting, UI/UX,
--  Website Development)
--
-- Safe to run repeatedly (idempotent: IF NOT EXISTS everywhere).
-- Does NOT touch landing_leads, contact_submissions,
-- career_applications or website_audit_requests.
-- ============================================================

-- ── 1. CREATE TABLE ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.location_leads (
  id            uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at    timestamptz NOT NULL    DEFAULT now(),

  -- page context
  service       text        NOT NULL    CONSTRAINT service_len    CHECK (length(service)   <= 200),
  location      text        NOT NULL    CONSTRAINT location_len   CHECK (length(location)  <= 200),
  page_slug     text        NOT NULL    CONSTRAINT slug_len       CHECK (length(page_slug) <= 300),
  page_url      text                    CONSTRAINT page_url_len   CHECK (length(page_url)  <= 2000),
  form_location text                    CONSTRAINT form_loc_len   CHECK (length(form_location) <= 100),

  -- contact fields
  name          text        NOT NULL    CONSTRAINT name_len       CHECK (length(name)       <= 200),
  email         text        NOT NULL    CONSTRAINT email_len      CHECK (length(email)      <= 320),
  phone         text                    CONSTRAINT phone_len      CHECK (length(phone)      <= 50),
  website_url   text                    CONSTRAINT url_len        CHECK (length(website_url) <= 500),
  message       text                    CONSTRAINT message_len    CHECK (length(message)    <= 5000),

  -- tracking / attribution
  referrer      text                    CONSTRAINT referrer_len   CHECK (length(referrer)      <= 2000),
  utm_source    text                    CONSTRAINT utm_src_len    CHECK (length(utm_source)    <= 200),
  utm_medium    text                    CONSTRAINT utm_med_len    CHECK (length(utm_medium)    <= 200),
  utm_campaign  text                    CONSTRAINT utm_camp_len   CHECK (length(utm_campaign)  <= 200),
  utm_term      text                    CONSTRAINT utm_term_len   CHECK (length(utm_term)      <= 200),
  utm_content   text                    CONSTRAINT utm_cont_len   CHECK (length(utm_content)   <= 200),
  user_agent    text                    CONSTRAINT ua_len         CHECK (length(user_agent)    <= 500),

  -- overflow bucket
  extra         jsonb       NOT NULL    DEFAULT '{}',

  -- CRM / workflow
  status        text        NOT NULL    DEFAULT 'new'
                            CONSTRAINT  status_values
                            CHECK (status IN ('new','contacted','qualified','won','lost','spam')),
  notes         text
);

COMMENT ON TABLE public.location_leads
  IS 'Leads captured from Services × Location pages (hero form). Written by the server action with the service role key only.';


-- ── 2. ADD COLUMNS IF MISSING (safe on re-run) ─────────────
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS service       text NOT NULL DEFAULT '';
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS location      text NOT NULL DEFAULT '';
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS page_slug     text NOT NULL DEFAULT '';
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS page_url      text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS form_location text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS name          text NOT NULL DEFAULT '';
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS email         text NOT NULL DEFAULT '';
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS phone         text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS website_url   text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS message       text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS referrer      text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS utm_source    text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS utm_medium    text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS utm_campaign  text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS utm_term      text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS utm_content   text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS user_agent    text;
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS extra         jsonb NOT NULL DEFAULT '{}';
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS status        text NOT NULL DEFAULT 'new';
ALTER TABLE public.location_leads ADD COLUMN IF NOT EXISTS notes         text;


-- ── 3. INDEXES ──────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_location_leads_created
  ON public.location_leads (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_location_leads_service
  ON public.location_leads (service, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_location_leads_location
  ON public.location_leads (location, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_location_leads_slug
  ON public.location_leads (page_slug, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_location_leads_status
  ON public.location_leads (status);


-- ── 4. ROW-LEVEL SECURITY ───────────────────────────────────
ALTER TABLE public.location_leads ENABLE ROW LEVEL SECURITY;

-- No policies → anon / authenticated have no access through PostgREST.
-- The service role key bypasses RLS, so the server action still works.

REVOKE ALL ON public.location_leads FROM anon;
REVOKE ALL ON public.location_leads FROM authenticated;


-- ============================================================
-- (a) LATEST 20 LEADS
-- ============================================================
/*
SELECT id, created_at, service, location, page_slug,
       name, email, phone, website_url, status
  FROM public.location_leads
 ORDER BY created_at DESC
 LIMIT 20;
*/


-- ============================================================
-- (b) LEADS PER SERVICE AND LOCATION (last 30 days)
-- ============================================================
/*
SELECT service,
       location,
       count(*)                                    AS total,
       count(*) FILTER (WHERE status = 'new')      AS new,
       count(*) FILTER (WHERE status = 'contacted') AS contacted,
       count(*) FILTER (WHERE status = 'qualified') AS qualified,
       count(*) FILTER (WHERE status = 'spam')     AS spam,
       min(created_at)                             AS earliest,
       max(created_at)                             AS latest
  FROM public.location_leads
 WHERE created_at >= now() - interval '30 days'
 GROUP BY service, location
 ORDER BY service, location;
*/


-- ============================================================
-- (c) LEADS PER PAGE (last 30 days)
-- ============================================================
/*
SELECT page_slug,
       service,
       location,
       count(*) AS total,
       max(created_at) AS latest
  FROM public.location_leads
 WHERE created_at >= now() - interval '30 days'
 GROUP BY page_slug, service, location
 ORDER BY total DESC;
*/


-- ============================================================
-- (d) CLEANUP — delete test rows
-- ============================================================
/*
DELETE FROM public.location_leads
 WHERE name ILIKE 'TEST - delete%';
*/
