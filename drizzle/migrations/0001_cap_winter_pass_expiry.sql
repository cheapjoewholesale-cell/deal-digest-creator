CREATE OR REPLACE FUNCTION public.winter_pass_expiry(activated timestamptz)
RETURNS timestamptz LANGUAGE sql IMMUTABLE SET search_path = public AS $$
 SELECT least(activated + interval '2160 hours', timestamptz '2027-04-01 04:59:59.999+00');
$$;
REVOKE ALL ON FUNCTION public.winter_pass_expiry(timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.winter_pass_expiry(timestamptz) TO service_role;
CREATE OR REPLACE FUNCTION public.activate_virtual_pass(p_number text, p_hash text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.virtual_passes; t timestamptz := now(); season_end timestamptz := '2027-04-01 05:00:00+00';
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
  IF t >= least(p.activation_deadline, season_end) THEN RETURN jsonb_build_object('error','The Winter Pass activation deadline has passed. The season ends 31 March 2027, Jamaica time.'); END IF;
  UPDATE public.virtual_passes SET activated_at = t, expires_at = public.winter_pass_expiry(t), failed_attempts = 0, locked_until = NULL WHERE id = p.id RETURNING * INTO p;
 ELSE
  UPDATE public.virtual_passes SET expires_at = least(expires_at, public.winter_pass_expiry(activated_at)), failed_attempts = 0, locked_until = NULL WHERE id = p.id RETURNING * INTO p;
 END IF;
 RETURN jsonb_build_object('pass_number',p.pass_number,'holder_name',p.holder_name,'activated_at',p.activated_at,'expires_at',p.expires_at,'status',CASE WHEN p.expires_at <= t THEN 'Expired' ELSE 'Active' END);
END;
$$;
REVOKE ALL ON FUNCTION public.activate_virtual_pass(text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.activate_virtual_pass(text,text) TO service_role;