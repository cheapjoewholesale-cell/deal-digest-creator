CREATE TABLE public.booking_enquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
 phone text NOT NULL DEFAULT '' CHECK (char_length(phone) <= 30),
 kind text NOT NULL CHECK (kind IN ('Trip planning','Custom tour','Places to stay','Dining & reservations','Membership question','Partner with us','Education initiative','Other question')),
 interest text NOT NULL DEFAULT '' CHECK (char_length(interest) <= 100),
 arrival date,
 departure date,
 guests integer NOT NULL DEFAULT 1 CHECK (guests BETWEEN 1 AND 100),
 region text NOT NULL DEFAULT '' CHECK (char_length(region) <= 100),
 message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 3000),
 consent boolean NOT NULL CHECK (consent = true),
 status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','closed')),
 ip_hash text NOT NULL,
 CHECK (departure IS NULL OR arrival IS NULL OR departure >= arrival)
);
GRANT ALL ON public.booking_enquiries TO service_role;
ALTER TABLE public.booking_enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX booking_enquiries_created_at_idx ON public.booking_enquiries(created_at DESC);
CREATE INDEX booking_enquiries_email_idx ON public.booking_enquiries(email, created_at);
CREATE INDEX booking_enquiries_ip_idx ON public.booking_enquiries(ip_hash, created_at);
CREATE FUNCTION public.submit_booking_enquiry(p_data jsonb, p_ip_hash text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_id uuid;
BEGIN
 PERFORM pg_advisory_xact_lock(hashtextextended('booking-ip:' || p_ip_hash, 0));
 PERFORM pg_advisory_xact_lock(hashtextextended('booking-email:' || (p_data->>'email'), 0));
 IF (SELECT count(*) FROM public.booking_enquiries WHERE email = p_data->>'email' AND created_at > now() - interval '15 minutes') >= 3
 OR (SELECT count(*) FROM public.booking_enquiries WHERE ip_hash = p_ip_hash AND created_at > now() - interval '15 minutes') >= 10 THEN
 RETURN jsonb_build_object('error', 'Please wait 15 minutes before sending another enquiry.');
 END IF;
 INSERT INTO public.booking_enquiries(name,email,phone,kind,interest,arrival,departure,guests,region,message,consent,ip_hash)
 VALUES(p_data->>'name',p_data->>'email',p_data->>'phone',p_data->>'kind',p_data->>'interest',NULLIF(p_data->>'arrival','')::date,NULLIF(p_data->>'departure','')::date,(p_data->>'guests')::integer,p_data->>'region',p_data->>'message',(p_data->>'consent')::boolean,p_ip_hash)
 RETURNING id INTO v_id;
 RETURN jsonb_build_object('id',v_id);
END;
$$;
REVOKE ALL ON FUNCTION public.submit_booking_enquiry(jsonb,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_booking_enquiry(jsonb,text) TO service_role;
COMMENT ON TABLE public.booking_enquiries IS 'Private booking and contact enquiries. Owner reviews through Lovable Cloud; no public reads.';