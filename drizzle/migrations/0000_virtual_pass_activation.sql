CREATE TABLE public.virtual_passes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 pass_number text UNIQUE NOT NULL,
 holder_name text NOT NULL,
 pin_hash text NOT NULL,
 payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending','paid','refunded')),
 activated_at timestamptz,
 expires_at timestamptz,
 activation_deadline timestamptz NOT NULL DEFAULT '2027-04-01 05:00:00+00',
 failed_attempts integer NOT NULL DEFAULT 0,
 locked_until timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.virtual_passes TO service_role;
ALTER TABLE public.virtual_passes ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.virtual_passes IS 'Private paid virtual cards; activation only through service-role RPC with PIN verification. No public row access.';
CREATE FUNCTION public.activate_virtual_pass(p_number text, p_hash text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.virtual_passes; t timestamptz := now();
BEGIN
 SELECT * INTO p FROM public.virtual_passes WHERE pass_number = p_number FOR UPDATE;
 IF NOT FOUND THEN RETURN jsonb_build_object('error','Pass number or PIN is incorrect.'); END IF;
 IF p.locked_until > t THEN RETURN jsonb_build_object('error','Too many attempts. Please try again in 15 minutes.'); END IF;
 IF p.pin_hash <> p_hash THEN
  UPDATE public.virtual_passes SET failed_attempts = failed_attempts + 1, locked_until = CASE WHEN failed_attempts + 1 >= 5 THEN t + interval '15 minutes' ELSE NULL END WHERE id = p.id;
  RETURN jsonb_build_object('error','Pass number or PIN is incorrect.');
 END IF;
 IF p.payment_status <> 'paid' THEN RETURN jsonb_build_object('error','This card is not eligible for activation. Please contact your seller.'); END IF;
 IF p.activated_at IS NULL THEN
  IF t >= p.activation_deadline THEN RETURN jsonb_build_object('error','The activation deadline for this card has passed.'); END IF;
  UPDATE public.virtual_passes SET activated_at = t, expires_at = t + interval '90 days', failed_attempts = 0, locked_until = NULL WHERE id = p.id RETURNING * INTO p;
 ELSE
  UPDATE public.virtual_passes SET failed_attempts = 0, locked_until = NULL WHERE id = p.id;
 END IF;
 RETURN jsonb_build_object('pass_number',p.pass_number,'holder_name',p.holder_name,'activated_at',p.activated_at,'expires_at',p.expires_at,'status',CASE WHEN p.expires_at <= t THEN 'Expired' ELSE 'Active' END);
END;
$$;
REVOKE ALL ON FUNCTION public.activate_virtual_pass(text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.activate_virtual_pass(text,text) TO service_role;