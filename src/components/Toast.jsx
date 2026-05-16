import { useState, useCallback } from 'react'

export function useToast() {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((msg, type = '') => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, msg, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3200)
  }, [])

  return { toasts, showToast }
}

export function ToastContainer({ toasts }) {
  if (!toasts.length) return null

  const bgColor = {
    success: '#2d6a4f',
    error:   '#c1121f',
    wish:    '#e63946',
    '':      '#1c1c1e',
  }

  return (
    <div style={{
      position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
      zIndex: 99999, display: 'flex', flexDirection: 'column', gap: 10,
      alignItems: 'center', pointerEvents: 'none',
    }}>
      {toasts.map(t => (
        <div key={t.id} className="toast-item"
          style={{ background: bgColor[t.type] || bgColor[''], color: '#fff' }}
          dangerouslySetInnerHTML={{ __html: t.msg }}
        />
      ))}
    </div>
  )
}
