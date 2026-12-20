import styles from './SocialLinks.module.css'

function SocialLinks({ github, linkedin }) {
  return (
    <>
      <h3 className={styles.title}>Bağlantılar</h3>
      <p className={styles.links}>
        <a href={github}>GitHub</a>
        <a href={linkedin}>LinkedIn</a>
      </p>
    </>
  )
}

export default SocialLinks
