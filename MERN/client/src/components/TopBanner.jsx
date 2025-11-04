import React, { useEffect, useState } from 'react'
import { api } from '../api.js'

export default function TopBanner() {
  const [top, setTop] = useState([])

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/api/top-searches')
        setTop(data.top || [])
      } catch {
        setTop([])
      }
    }
    load()
  }, [])

  if (!top.length) return null

  return (
    <div className="banner">
      <strong>Top searches:</strong>
      {top.map((t, i) => (
        <span key={i} className="badge">{t.term} ({t.count})</span>
      ))}
    </div>
  )
}
