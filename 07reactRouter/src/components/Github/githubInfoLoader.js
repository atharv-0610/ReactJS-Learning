export async function githubInfoLoader({ request }) {
  const response = await fetch('https://api.github.com/users/atharv-0610', {
    signal: request.signal,
  })
  if (!response.ok) throw new Error('GitHub profile request failed')
  return response.json()
}
