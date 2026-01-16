import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Blog() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    api.get('/api/posts').then((res) => setPosts(res.data)).catch(() => {})
  }, [])

  return (
    <div>
      <h2>Blog</h2>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map((p) => (
        <article key={p._id} className="card">
          <h3>{p.title}</h3>
          <p>{p.content}</p>
          <small>By {p.author?.name || 'Unknown'}</small>
        </article>
      ))}
    </div>
  )
}
