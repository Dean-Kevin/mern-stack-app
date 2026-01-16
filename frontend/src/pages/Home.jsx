import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="card">
      <h1>Welcome to the MERN Blog</h1>
      <p>This is a simple example blog built with React, Express and MongoDB.</p>
      <p>
        Explore recent posts on the <Link to="/blog">Blog</Link>, or create a new post if you're signed in.
      </p>
    </div>
  )
}
