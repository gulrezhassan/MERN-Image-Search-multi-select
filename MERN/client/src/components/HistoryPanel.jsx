import React, { useEffect, useState } from 'react'
import { api } from '../api.js'

export default function HistoryPanel() {
  const [items, setItems] = useState([])

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/api/history')
        setItems(data.history || [])
      } catch {
        setItems([])
      }
    }
    load()
  }, [])

  return (
    <div className="card">
      <h3>Your search history</h3>
      {!items.length && <div className="muted">No history yet.</div>}
      <ul className="history">
        {items.map(h => (
          <li key={h._id}>
            <span className="term">{h.term}</span>
            <span className="time">{new Date(h.createdAt).toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
