const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSd46otCELvH__sjB9vhdTv-silgVNgd78SzikJEe3AB0FtPmA/formResponse'
const EMAIL_FIELD = 'entry.332217762'
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : ''
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return res.status(400).json({ error: 'Please enter a valid email address' })
  }

  const upstream = await fetch(FORM_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ [EMAIL_FIELD]: email }),
  })
  if (!upstream.ok) {
    return res.status(502).json({ error: 'Could not save your email, please try again' })
  }

  return res.status(200).json({ ok: true })
}
