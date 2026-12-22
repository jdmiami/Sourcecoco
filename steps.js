// Counts how far visitors get in the order film. Only the step name is sent:
// no address, contact details, ZIP code, order code or checkout link.
{
 window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments) }
 window.va('beforeSend', event => {
  const url = new URL(event.url)
  url.search = url.hash = ''
  return { ...event, url: url.href }
 })
 let last
 window.scStep = name => {
  const step = String(name || '').toLowerCase().replace(/[^a-z_-]/g, '').slice(0, 40)
  if (!step || step === last) return
  last = step
  window.va('pageview', { path: '/order/' + step, route: '/order/' + step })
 }
 window.va('pageview', { path: '/', route: '/' })
}
