import React, { useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'

export default function CreatePost() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      await api.post('/api/posts', { title, content }, { headers: { Authorization: `Bearer ${token}` } })
      navigate('/')
    } catch (err) {
      alert(err.response?.data?.message || 'Failed')
    }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h2>Create Post</h2>
      <label>Title</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <label>Content</label>
      <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      <button type="submit">Create</button>
    </form>
  )
}
