import styles from './Avatar.module.css'

function Avatar({ src, name }) {
  return <img className={styles.avatar} src={src} alt={name} />
}

export default Avatar
