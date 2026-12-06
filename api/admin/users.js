import { createClient } from '@supabase/supabase-js';

const json = (res, status, body) => { res.statusCode = status; res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(body)); };

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  if (!['GET', 'POST', 'PATCH'].includes(req.method)) return json(res, 405, { error: 'Method not allowed' });
  const url = process.env.SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  const adminEmail = (process.env.INITIAL_ADMIN_EMAIL || '').trim().toLowerCase();
  if (!url || !secret || !adminEmail) return json(res, 503, { error: 'Admin setup is not configured yet.' });
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return json(res, 401, { error: 'Sign in required.' });
  const root = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: authData, error: authError } = await root.auth.getUser(token);
  if (authError || !authData.user) return json(res, 401, { error: 'Your session is invalid. Please sign in again.' });
  const user = authData.user;
  const { data: profile } = await root.from('profiles').select('role').eq('id', user.id).maybeSingle();

  if (req.method === 'POST' && req.body?.action === 'bootstrap') {
    if ((user.email || '').toLowerCase() !== adminEmail) return json(res, 403, { error: 'This account is not the configured administrator.' });
    const { count, error: countError } = await root.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'admin');
    if (countError) return json(res, 500, { error: 'Could not check administrator setup.' });
    if ((count || 0) === 0 || profile?.role === 'admin') {
      const { error } = await root.from('profiles').update({ role: 'admin', updated_at: new Date().toISOString() }).eq('id', user.id);
      if (error) return json(res, 500, { error: 'Could not activate administrator access.' });
      await root.from('vehicles').update({ model: 'Yamaha Ray ZR Street Rally', updated_at: new Date().toISOString() }).eq('user_id', user.id).or('model.is.null,model.eq.');
      return json(res, 200, { role: 'admin' });
    }
    return json(res, 409, { error: 'An administrator has already been set up.' });
  }

  if (profile?.role !== 'admin') return json(res, 403, { error: 'Administrator access required.' });
  if (req.method === 'GET') {
    const { data, error } = await root.auth.admin.listUsers({ perPage: 1000 });
    if (error) return json(res, 500, { error: 'Could not load accounts.' });
    const { data: profiles } = await root.from('profiles').select('id, display_name, role, created_at');
    const byId = new Map((profiles || []).map((p) => [p.id, p]));
    return json(res, 200, { users: data.users.map((u) => ({ id: u.id, email: u.email, ...byId.get(u.id), disabled: !!u.banned_until })) });
  }
  if (req.method === 'POST') {
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!email || email.length > 254) return json(res, 400, { error: 'Enter a valid email address.' });
    const { data, error } = await root.auth.admin.inviteUserByEmail(email, { data: { display_name: String(req.body?.displayName || '').trim().slice(0, 80) } });
    if (error) return json(res, 400, { error: error.message });
    if (req.body?.vehicleModel) await root.from('vehicles').update({ model: String(req.body.vehicleModel).slice(0, 120) }).eq('user_id', data.user.id);
    return json(res, 201, { ok: true });
  }
  const id = String(req.body?.id || '');
  if (!id || id === user.id && req.body?.disabled) return json(res, 400, { error: 'That account action is not allowed.' });
  if (typeof req.body?.disabled === 'boolean') {
    const { error } = await root.auth.admin.updateUserById(id, { ban_duration: req.body.disabled ? '876000h' : 'none' });
    if (error) return json(res, 400, { error: error.message });
  }
  if (req.body?.action === 'reset') {
    const { data: target } = await root.auth.admin.getUserById(id);
    if (!target?.user?.email) return json(res, 404, { error: 'Account not found.' });
    const { error } = await root.auth.resetPasswordForEmail(target.user.email, { redirectTo: process.env.PASSWORD_RESET_REDIRECT || undefined });
    if (error) return json(res, 400, { error: 'Could not send the password reset email.' });
  }
  if (req.body?.displayName !== undefined) {
    const { error } = await root.from('profiles').update({ display_name: String(req.body.displayName).trim().slice(0, 80) }).eq('id', id);
    if (error) return json(res, 400, { error: 'Could not update that profile.' });
  }
  return json(res, 200, { ok: true });
}
