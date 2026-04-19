import { useState } from 'react'
import { motion } from 'framer-motion'
import styles from './BountyPoster.module.css'

const BOUNTY = {
  amount: '¥ 2,000,000,000',
  alias: '"Lady Luck"',
  crimes: [
    'Replying to texts on her own schedule (she will get to it)',
    'Caring too much for everyone except telling anyone how she feels',
    'Keeping her feelings to herself like classified government files',
    'Spreading dangerous levels of brainrot humour',
    'Being a genuinely good singer and refusing to do duet',
  ],
  wanted: 'DEAD OR ALIVE',
  issuedBy: 'The World Government of Friendship',
  photo: '/photos/bounty.jpg',
}

export default function BountyPoster({ onBack }) {
  const [imgError, setImgError] = useState(false)

  return (
    <motion.div
      className={styles.screen}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.grain} />

      <motion.button
        className={styles.backBtn}
        onClick={onBack}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Go back"
      >
        ← Back
      </motion.button>

      {/* Scrollable wrapper so poster fits on small screens */}
      <div className={styles.posterWrapper}>
        <motion.div
          className={styles.poster}
          initial={{ scale: 0.85, opacity: 0, rotate: -2 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 16, stiffness: 160, delay: 0.2 }}
        >
          <div className={styles.posterAging} />

          <div className={styles.posterHeader}>
            <div className={styles.ornamentLine} />
            <span className={styles.wantedLabel}>WANTED</span>
            <div className={styles.ornamentLine} />
          </div>

          <div className={styles.wantedStatus}>{BOUNTY.wanted}</div>

          <div className={styles.photoContainer}>
            {!imgError ? (
              <img
                src={BOUNTY.photo}
                alt="Navya"
                className={styles.photo}
                onError={() => setImgError(true)}
                width="190"
                height="220"
              />
            ) : (
              <div className={styles.photoPlaceholder}>
                <span className={styles.silhouette}>👤</span>
                <span className={styles.placeholderHint}>Drop bounty.jpg in /public/photos/</span>
              </div>
            )}
          </div>

          <div className={styles.nameSection}>
            <p className={styles.realName}>NAVYA</p>
            <p className={styles.alias}>a.k.a. {BOUNTY.alias}</p>
          </div>

          <div className={styles.bountyAmount}>{BOUNTY.amount}</div>
          <div className={styles.bountyLabel}>BOUNTY</div>

          <div className={styles.posterDivider} />

          <div className={styles.crimesSection}>
            <p className={styles.crimesTitle}>Crimes</p>
            <ul className={styles.crimesList}>
              {BOUNTY.crimes.map((crime, i) => (
                <li key={i} className={styles.crime}>✦ {crime}</li>
              ))}
            </ul>
          </div>

          <div className={styles.posterDivider} />

          <div className={styles.posterFooter}>
            <p className={styles.issuedBy}>{BOUNTY.issuedBy}</p>
            <div className={styles.stampContainer}>
              <div className={styles.stamp}><span>APPROVED</span></div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.p
        className={styles.tagline}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
      >
        My Lady Luck — the most wanted person in my world.
      </motion.p>
    </motion.div>
  )
}
