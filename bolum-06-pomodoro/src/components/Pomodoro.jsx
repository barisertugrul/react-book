import { useEffect, useRef, useState } from 'react'
import { durations } from '../durations.js'
import { formatTime } from '../formatTime.js'
import styles from './Pomodoro.module.css'

function Pomodoro() {
  const [mode, setMode] = useState('work')
  const [seconds, setSeconds] = useState(durations.work)
  const [isRunning, setIsRunning] = useState(false)
  const [completed, setCompleted] = useState(0)
  const [task, setTask] = useState('')
  const endTimeRef = useRef(null)
  const taskInputRef = useRef(null)

  const isFinished = seconds === 0
  const modeLabel = mode === 'work' ? 'Çalışma' : 'Mola'
  const title = isFinished
    ? 'Süre doldu!'
    : `${formatTime(seconds)} ${modeLabel}`

  useEffect(() => {
    if (!isRunning) return

    const timerId = setInterval(() => {
      const msLeft = endTimeRef.current - Date.now()
      const secondsLeft = Math.max(0, Math.round(msLeft / 1000))
      setSeconds(secondsLeft)

      if (secondsLeft === 0) {
        setIsRunning(false)
        if (mode === 'work') setCompleted((c) => c + 1)
      }
    }, 1000)

    return () => clearInterval(timerId)
  }, [isRunning, mode])

  useEffect(() => {
    document.title = title
  }, [title])

  function startTimer(duration) {
    endTimeRef.current = Date.now() + duration * 1000
    setSeconds(duration)
    setIsRunning(true)
  }

  function handleReset() {
    setIsRunning(false)
    setSeconds(durations[mode])
  }

  function handleStartBreak() {
    setMode('break')
    startTimer(durations.break)
  }

  function handleNewSession() {
    setMode('work')
    setSeconds(durations.work)
    setTask('')
    taskInputRef.current.focus()
  }

  return (
    <section className={styles.card}>
      <input
        ref={taskInputRef}
        className={styles.task}
        aria-label="Görev"
        placeholder="Ne üzerinde çalışıyorsunuz?"
        value={task}
        onChange={(event) => setTask(event.target.value)}
      />
      <h2>{isFinished ? 'Süre doldu!' : modeLabel}</h2>
      <p className={styles.time}>{formatTime(seconds)}</p>

      {isFinished ? (
        <div className={styles.buttons}>
          {mode === 'work' ? (
            <button type="button" onClick={handleStartBreak}>
              Molayı başlat
            </button>
          ) : (
            <button type="button" onClick={handleNewSession}>
              Yeni oturum
            </button>
          )}
        </div>
      ) : (
        <div className={styles.buttons}>
          {isRunning ? (
            <button
              type="button"
              onClick={() => setIsRunning(false)}
            >
              Duraklat
            </button>
          ) : (
            <button
              type="button"
              onClick={() => startTimer(seconds)}
            >
              Başlat
            </button>
          )}
          <button
            type="button"
            disabled={seconds === durations[mode]}
            onClick={handleReset}
          >
            Sıfırla
          </button>
        </div>
      )}

      <p className={styles.completed}>
        Tamamlanan oturum: {completed}
      </p>
    </section>
  )
}

export default Pomodoro
