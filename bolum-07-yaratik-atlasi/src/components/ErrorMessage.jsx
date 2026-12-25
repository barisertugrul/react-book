import styles from './ErrorMessage.module.css'

function ErrorMessage({ message, onRetry }) {
  return (
    <div role="alert" className={styles.error}>
      <p>{message}</p>
      <button type="button" onClick={onRetry}>
        Tekrar dene
      </button>
    </div>
  )
}

export default ErrorMessage
