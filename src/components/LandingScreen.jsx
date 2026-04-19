import { motion } from 'framer-motion'
import PolaroidWall from './PolaroidWall.jsx'
import styles from './LandingScreen.module.css'

export default function LandingScreen({ onOpen }) {
  return (
    <motion.div
      className={styles.screen}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Decorative grain overlay */}
      <div className={styles.grain} />

      {/* Polaroid wall background */}
      <PolaroidWall />

      {/* Overlay gradient so text is readable */}
      <div className={styles.overlay} />

      {/* Hero content */}
      <div className={styles.hero}>
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          Happy Birthday,<br />
          <span className={styles.name}>Mario</span>
        </motion.h1>

        <motion.p
          className={styles.tagline}
        >
          My Lady Luck ✦
        </motion.p>

        <motion.button
          className={styles.ctaButton}
          onClick={onOpen}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className={styles.ctaIcon}>🗺️</span>
          Open the Treasure
        </motion.button>
      </div>

      {/* One Piece subtle compass decoration */}
      <motion.div
        className={styles.compassDecor}
        initial={{ opacity: 0, rotate: -30 }}
        animate={{ opacity: 0.18, rotate: 0 }}
        transition={{ delay: 1.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        ✦
      </motion.div>
    </motion.div >
  )
}
