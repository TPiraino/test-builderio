import { useState } from 'react'
import './App.css'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div className="component-card">
      <h2>Contador</h2>
      <p className="counter-value">{count}</p>
      <div className="button-group">
        <button onClick={() => setCount(c => c - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount(c => c + 1)}>+</button>
      </div>
    </div>
  )
}

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Aprender React', done: true },
    { id: 2, text: 'Crear componentes', done: false },
    { id: 3, text: 'Dominar hooks', done: false },
  ])
  const [input, setInput] = useState('')

  const toggle = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const addTodo = () => {
    if (!input.trim()) return
    setTodos([...todos, { id: Date.now(), text: input, done: false }])
    setInput('')
  }

  return (
    <div className="component-card">
      <h2>Lista de Tareas</h2>
      <div className="todo-input">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          placeholder="Nueva tarea..."
        />
        <button onClick={addTodo}>Agregar</button>
      </div>
      <ul className="todo-list">
        {todos.map(t => (
          <li key={t.id} className={t.done ? 'done' : ''} onClick={() => toggle(t.id)}>
            {t.done ? '✓' : '○'} {t.text}
          </li>
        ))}
      </ul>
    </div>
  )
}

function UserCard({ name, role, avatar }) {
  return (
    <div className="user-card">
      <div className="avatar">{avatar}</div>
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  )
}

function UserCards() {
  const users = [
    { name: 'Ana Garcia', role: 'Frontend Dev', avatar: '👩‍💻' },
    { name: 'Carlos Lopez', role: 'Backend Dev', avatar: '👨‍💻' },
    { name: 'Maria Torres', role: 'Diseñadora UX', avatar: '🎨' },
    { name: 'Pedro Ruiz', role: 'DevOps', avatar: '🛠️' },
  ]
  return (
    <div className="component-card">
      <h2>Equipo</h2>
      <div className="users-grid">
        {users.map(u => <UserCard key={u.name} {...u} />)}
      </div>
    </div>
  )
}

function ProgressBars() {
  const skills = [
    { name: 'React', value: 85, color: '#61dafb' },
    { name: 'JavaScript', value: 92, color: '#f7df1e' },
    { name: 'CSS', value: 78, color: '#264de4' },
    { name: 'Node.js', value: 70, color: '#68a063' },
  ]
  return (
    <div className="component-card">
      <h2>Skills</h2>
      {skills.map(s => (
        <div key={s.name} className="progress-item">
          <div className="progress-label">
            <span>{s.name}</span>
            <span>{s.value}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${s.value}%`, backgroundColor: s.color }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function ThemeToggle() {
  const [dark, setDark] = useState(false)
  return (
    <div className="component-card" style={dark ? { background: '#1a1a2e', color: '#eee' } : {}}>
      <h2>Tema</h2>
      <button className="theme-btn" onClick={() => setDark(!dark)}>
        {dark ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
      </button>
    </div>
  )
}

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React Demo</h1>
        <p>Componentes de prueba</p>
      </header>
      <div className="grid">
        <Counter />
        <TodoList />
        <UserCards />
        <ProgressBars />
        <ThemeToggle />
      </div>
    </div>
  )
}

export default App
