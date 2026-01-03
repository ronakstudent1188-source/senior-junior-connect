import { useState, useEffect, useMemo } from 'react'
import { db } from '../firebase'
import { collection, onSnapshot } from 'firebase/firestore'

function Home() {
  const [profiles, setProfiles] = useState([])
  const [query, setQuery] = useState('')
  const [dept, setDept] = useState('All')
  const [minRating, setMinRating] = useState(0)
  const [requests, setRequests] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // 🔥 Real-time fetch from Firestore
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'profiles'),
      (snapshot) => {
        const data = snapshot.docs.map(doc => {
          const d = doc.data()
          return {
            id: doc.id,
            name: d.name ?? 'Unknown',
            dept: d.dept ?? 'General',
            skill: d.skill ?? '',
            rating: Number(d.rating ?? 0),
            slots: Number(d.slots ?? 0),
          }
        })
        setProfiles(data)
        setLoading(false)
      },
      (err) => {
        console.error('Error fetching profiles:', err)
        setError('Could not load profiles. Check Firestore setup.')
        setLoading(false)
      }
    )
    return () => unsub()
  }, [])

  // 🔥 Build department dropdown dynamically
  const departments = useMemo(() => {
    const set = new Set(profiles.map(p => p.dept).filter(Boolean))
    return ['All', ...Array.from(set)]
  }, [profiles])

  // 🔥 Filtering logic
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const min = Number(minRating) || 0
    return profiles.filter(p => {
      const nameMatch = (p.name || '').toLowerCase().includes(q)
      const skillMatch = (p.skill || '').toLowerCase().includes(q)
      const matchesQuery = q === '' ? true : nameMatch || skillMatch
      const matchesDept = dept === 'All' ? true : p.dept === dept
      const matchesRating = p.rating >= min
      return matchesQuery && matchesDept && matchesRating
    })
  }, [query, dept, minRating, profiles])

  // 🔥 Handle request button
  const handleRequest = (id) => {
    const profile = profiles.find(p => p.id === id)
    if (!profile) return
    const used = requests[id] || 0
    if (used >= profile.slots) {
      alert(`No slots left for ${profile.name}. Try another senior.`)
      return
    }
    setRequests(prev => ({ ...prev, [id]: used + 1 }))
    alert(`Request sent to ${profile.name}!`)
  }

  return (
    <div style={styles.page}>
      <header style={styles.hero}>
        <h1 style={styles.heroTitle}>Find Your Senior</h1>
        <p style={styles.heroSubtitle}>
          Guidance, mentorship, and support from the best in college
        </p>
      </header>

      {/* Filters */}
      <div style={styles.filters}>
        <input
          type="text"
          placeholder="🔍 Search by name or skill"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.input}
        />

        <select value={dept} onChange={(e) => setDept(e.target.value)} style={styles.select}>
          {departments.map(d => (<option key={d} value={d}>{d}</option>))}
        </select>

        <select value={minRating} onChange={(e) => setMinRating(e.target.value)} style={styles.select}>
          <option value={0}>Rating: All</option>
          <option value={4.0}>Rating: 4.0+</option>
          <option value={4.5}>Rating: 4.5+</option>
        </select>
      </div>

      {/* States */}
      {loading && <p style={styles.empty}>Loading profiles…</p>}
      {error && <p style={styles.empty}>{error}</p>}

      {/* Profiles Grid */}
      {!loading && !error && (
        <div style={styles.grid}>
          {filtered.length === 0 ? (
            <p style={styles.empty}>😕 No seniors match your search. Try changing filters.</p>
          ) : (
            filtered.map(p => (
              <div key={p.id} style={styles.card}>
                <div style={styles.avatar}>{p.name.charAt(0)}</div>
                <h3 style={styles.name}>{p.name}</h3>
                <span style={styles.badge}>{p.dept}</span>
                <p style={styles.skill}>{p.skill}</p>
                <p style={styles.meta}>
                  ⭐ {p.rating} • 🎓 Slots: {Math.max(0, p.slots - (requests[p.id] || 0))}
                </p>
                <button
                  style={styles.button}
                  onClick={() => handleRequest(p.id)}
                  disabled={(requests[p.id] || 0) >= p.slots}
                >
                  {(requests[p.id] || 0) >= p.slots ? 'No slots left' : 'Request Guidance'}
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

const styles = {
  page: { background: '#f5f5f5', minHeight: '100vh', padding: '20px', fontFamily: 'Segoe UI, sans-serif' },
  hero: { textAlign: 'center', marginBottom: '30px' },
  heroTitle: { fontSize: '2.5rem', margin: '10px 0', color: '#2e7d32' },
  heroSubtitle: { fontSize: '1.2rem', color: '#555' },
  filters: { display: 'flex', gap: 12, marginBottom: 24, justifyContent: 'center', flexWrap: 'wrap', padding: '10px 20px', background: '#fff', borderRadius: 12, boxShadow: '0 4px 10px rgba(0,0,0,0.05)' },
  input: { padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', flex: '1 1 280px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  select: { padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 20 },
  card: { background: '#fff', borderRadius: 12, padding: 20, textAlign: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' },
  avatar: { width: 60, height: 60, borderRadius: '50%', background: '#f9a825', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, margin: '0 auto 10px' },
  name: { margin: '8px 0 4px', fontSize: '1.2rem', color: '#333' },
  badge: { background: '#e0f2f1', padding: '4px 10px', borderRadius: 12, fontSize: 12, color: '#2e7d32' },
  skill: { margin: '10px 0', color: '#444' },
  meta: { fontSize: 14, color: '#666', marginBottom: 12 },
  button: { padding: '10px 14px', background: '#2e7d32', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' },
  empty: { textAlign: 'center', color: '#777', fontSize: '1rem', marginTop: '20px' },
}

export default Home
