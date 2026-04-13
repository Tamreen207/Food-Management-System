const url = 'http://localhost:5000/api/auth/login'
const body = JSON.stringify({ email: 'admin@foodms.com', password: 'Admin@123' })

try {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  })
  console.log('status:', res.status)
  console.log('body:', await res.text())
} catch (error) {
  console.error('error:', error)
}
