// Counts how far visitors get in the order film. Only the step name is sent:
// no address, contact details, ZIP code, order code or checkout link.
{
 const count = step => {
  try { fetch('/api/count', { method: 'POST', body: step, keepalive: true, credentials: 'omit' }).catch(() => {}) } catch {}
 }
 let last
 window.scStep = name => {
  const step = String(name || '').toLowerCase().replace(/[^a-z_-]/g, '').slice(0, 40)
  if (!step || step === last) return
  last = step
  count(step)
 }
 count('visit')
}
