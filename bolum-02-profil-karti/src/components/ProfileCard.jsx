import Avatar from './Avatar.jsx'
import Card from './Card.jsx'
import SocialLinks from './SocialLinks.jsx'
import styles from './ProfileCard.module.css'

function ProfileCard({
  name,
  job,
  bio = 'Henüz tanıtım eklenmedi.',
  avatar,
  github,
  linkedin,
}) {
  return (
    <Card>
      <Avatar src={avatar} name={name} />
      <h2 className={styles.title}>{name}</h2>
      <p className={styles.job}>{job}</p>
      <p>{bio}</p>
      <SocialLinks github={github} linkedin={linkedin} />
    </Card>
  )
}

export default ProfileCard
