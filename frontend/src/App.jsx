import { useState, useEffect } from 'react'
import { fetchTodos, createTodo, toggleTodo, deleteTodo } from './api/todoApi'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setError(null)
        const data = await fetchTodos()
        if (!cancelled) setTodos(data)
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to load todos')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    const title = input.trim()
    if (!title) return
    setInput('')
    try {
      const created = await createTodo(title)
      setTodos((prev) => [...prev, created])
    } catch (e) {
      setError(e.message || 'Failed to add todo')
    }
  }

  const handleToggle = async (id) => {
    try {
      const updated = await toggleTodo(id)
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
    } catch (e) {
      setError(e.message || 'Failed to update todo')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id)
      setTodos((prev) => prev.filter((t) => t.id !== id))
    } catch (e) {
      setError(e.message || 'Failed to delete todo')
    }
  }

  const completedCount = todos.filter((t) => t.completed).length

  return (
    <div className="app">
      <header className="header">
        <h1>Todo</h1>
        <p className="subtitle">Spring Boot + MySQL + React</p>
      </header>

      <form className="form" onSubmit={handleAdd}>
        <input
          type="text"
          className="input"
          placeholder="What needs to be done?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
        />
        <button type="submit" className="btn btn-primary" disabled={!input.trim()}>
          Add
        </button>
      </form>

      {error && (
        <div className="banner error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading">Loading…</div>
      ) : (
        <section className="list-section">
          {todos.length > 0 && (
            <p className="count">
              {completedCount} of {todos.length} completed
            </p>
          )}
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <button
                  type="button"
                  className="checkbox"
                  onClick={() => handleToggle(todo.id)}
                  aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
                >
                  {todo.completed && <span className="check">✓</span>}
                </button>
                <span className="todo-title">{todo.title}</span>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => handleDelete(todo.id)}
                  aria-label="Delete"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          {todos.length === 0 && !loading && (
            <p className="empty">No todos yet. Add one above.</p>
          )}
        </section>
      )}
    </div>
  )
}

export default App
