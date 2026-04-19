import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './MapReveal.module.css'

const LETTER = `Hey Mario,

I don't even remember how it started. 9th class, somewhere between classes and chaos, but somehow you just became a constant. The kind of constant I didn't know I needed until you were already there. Over the years you became the first person I call when something good happens and the first person I reach out to when everything falls apart. You read my mood through a text before I've even figured it out myself. You believed in me when I genuinely didn't, and when the rest of the world had its doubts, you didn't. Not even for a second. That's not a small thing, Mario. That's everything.

Every time we meet, hours disappear and it still feels like we needed more time. You know exactly how to handle my tantrums (which, let's be honest, is a skill). You're the one who gets the whole unfiltered version of me, the happy, the messy, the in-between. And somewhere along the way I realized you're my lucky charm. Not just because things go right when you're around, but because having you in my corner makes me braver.

These days, going back home means one thing to me, seeing you. Dehradun to Mathura feels like nothing when it means getting that time back. And when it doesn't happen, something just feels off, like the trip was incomplete. That's how I know what you mean to me. Not just in the big moments, but in that quiet feeling of something missing when you're not around.

Also, we have a very pending jam session and I am absolutely holding you to that.

Eight years of this and I'd pick you every single time. I'm proud of you, I believe in you, and I hope this birthday feels as special as you are to me.

Always in your corner <3`

export default function MapReveal({ onBounty, onBack }) {
  const [unrolled, setUnrolled] = useState(false)
  const [showLetter, setShowLetter] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setUnrolled(true), 400)
    const t2 = setTimeout(() => setShowLetter(true), 1400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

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

      <div className={styles.scrollContainer}>
        <motion.div
          className={styles.roller}
          initial={{ scaleX: 0.6, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.div
          className={styles.parchment}
          initial={{ scaleY: 0, transformOrigin: 'top center' }}
          animate={{ scaleY: unrolled ? 1 : 0, transformOrigin: 'top center' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.mapDecoTop}>
            <span className={styles.compassRose}></span>
            <span className={styles.mapTitle}>Mario, you are the treasure 🌹</span>
            <span className={styles.mapDate}>20th April</span>
          </div>

          <div className={styles.divider} />

          <AnimatePresence>
            {showLetter && (
              <motion.div
                className={styles.letterContent}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className={styles.letterText}>{LETTER}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className={styles.divider} />

          <div className={styles.mapDecoBottom}>
            <span className={styles.seal}>⚓</span>
            <span className={styles.sealText}>Sealed with luck</span>
          </div>
        </motion.div>

        <motion.div
          className={styles.roller}
          initial={{ scaleX: 0.6, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
        />
      </div>

      <AnimatePresence>
        {showLetter && (
          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.button
              className={styles.bountyBtn}
              onClick={onBounty}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              ☠️ See Your Bounty
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}