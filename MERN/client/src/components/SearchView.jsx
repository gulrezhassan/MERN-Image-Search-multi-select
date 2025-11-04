import React, { useMemo, useState } from 'react'
import { api } from '../api.js'

export default function SearchView() {
  const [term, setTerm] = useState('')
  const [results, setResults] = useState([])
  const [meta, setMeta] = useState({ term: '', count: 0 })
  const [selected, setSelected] = useState(() => new Set())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async e => {
    e.preventDefault()
    const q = term.trim()
    if (!q) return
    setLoading(true)
    setError('')
    try {
      const { data } = await api.post('/api/search', { term: q })
      setResults(data.images || [])
      setMeta({ term: data.term, count: data.count })
      setSelected(new Set())
    } catch (e) {
      setError('Search failed')
    } finally {
      setLoading(false)
    }
  }

  const toggle = id => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectedCount = useMemo(() => selected.size, [selected])

  return (
    <div className="card">
      <form onSubmit={onSubmit} className="row">
        <input
          value={term}
          onChange={e => setTerm(e.target.value)}
          placeholder="Search Unsplash images..."
        />
        <button disabled={loading} type="submit">{loading ? 'Searching...' : 'Search'}</button>
      </form>

      {meta.term && (
        <div className="muted">You searched for '{meta.term}' — {meta.count} results.</div>
      )}

      {results.length > 0 && (
        <div>
          <div className="muted">Selected: {selectedCount} images</div>
          <div className="grid-4">
            {results.map(img => (
              <div key={img.id} className="img-card">
                <label className="check-overlay">
                  <input type="checkbox" checked={selected.has(img.id)} onChange={() => toggle(img.id)} />
                  <span></span>
                </label>
                {img.thumb && <img src={img.thumb} alt={img.description || 'image'} />}
                <div className="caption">{img.author}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {error && <div className="error">{error}</div>}
    </div>
  )
}
