// Fire-and-forget notification to the serverless function.
// Works on Vercel natively; on Netlify a redirect maps /api/* to its function.
// If anything fails, the site keeps working — she still sees the confirmation page.
export async function sendNotification(details) {
  try {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(details),
    })
    return res.ok
  } catch {
    return false
  }
}
