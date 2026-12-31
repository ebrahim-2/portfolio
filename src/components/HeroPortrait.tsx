import Image from 'next/image'
import portrait from '@/images/ebrahim-hero.webp'
import styles from './HeroPortrait.module.css'

export function HeroPortrait() {
  return (
    <div className={styles.art}>
      <div className={styles.crop}>
        <Image src={portrait} alt="Ebrahim Alkhamesi" priority />
      </div>
    </div>
  )
}
