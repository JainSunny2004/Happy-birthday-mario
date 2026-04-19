import { useMemo } from 'react'
import styles from './PolaroidWall.module.css'

const PHOTO_COUNT = 12

function Polaroid({ index, style, swayDelay, swayDuration, rotation }) {
  const src = `/photos/photo${index + 1}.jpg`

  return (
    <div
      className={styles.polaroidWrap}
      style={{
        ...style,
        '--sway-delay': `${swayDelay}s`,
        '--sway-duration': `${swayDuration}s`,
        '--rotation': `${rotation}deg`,
      }}
    >
      <div className={styles.clip} />
      <div className={styles.polaroid}>
        <div className={styles.photoFrame}>
          <img
            src={src}
            alt={`Memory ${index + 1}`}
            className={styles.photo}
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.parentElement.classList.add(styles.placeholder)
            }}
            loading="lazy"
            width="170"
            height="170"
          />
        </div>
        <div className={styles.caption}>✦ memory ✦</div>
      </div>
    </div>
  )
}

export default function PolaroidWall() {
  const strings = useMemo(() => {
    return [
      // Row 1 — 5 photos across the top
      {
        top: '-2%',
        photos: [
          { left: '2%',  rotation: -6, swayDelay: 0,   swayDuration: 3.2 },
          { left: '20%', rotation:  3, swayDelay: 0.4, swayDuration: 3.8 },
          { left: '40%', rotation: -4, swayDelay: 0.8, swayDuration: 3.5 },
          { left: '60%', rotation:  5, swayDelay: 0.2, swayDuration: 4.0 },
          { left: '78%', rotation: -3, swayDelay: 0.6, swayDuration: 3.3 },
        ]
      },
      // Row 2 — 2 photos on far left & right, center clear for title
      {
        top: '28%',
        photos: [
          { left: '2%',  rotation:  4, swayDelay: 1.0, swayDuration: 3.6 },
          { left: '78%', rotation: -2, swayDelay: 1.2, swayDuration: 3.9 },
        ]
      },
      // Row 3 — 5 photos across the bottom
      {
        top: '62%',
        photos: [
          { left: '2%',  rotation: -3, swayDelay: 0.5, swayDuration: 4.1 },
          { left: '20%', rotation:  5, swayDelay: 0.9, swayDuration: 3.7 },
          { left: '40%', rotation: -6, swayDelay: 0.1, swayDuration: 3.3 },
          { left: '60%', rotation:  3, swayDelay: 0.8, swayDuration: 4.3 },
          { left: '78%', rotation: -4, swayDelay: 0.3, swayDuration: 3.5 },
        ]
      },
    ]
  }, [])

  let photoIndex = 0

  return (
    <div className={styles.wall} aria-hidden="true">
      {strings.map((row, rowIdx) => (
        <div key={rowIdx} className={styles.stringRow} style={{ top: row.top }}>
          <svg className={styles.string} viewBox="0 0 1200 50" preserveAspectRatio="none">
            <path
              d="M0 10 Q300 38 600 10 Q900 -18 1200 10"
              fill="none"
              stroke="var(--color-string)"
              strokeWidth="2.5"
              opacity="0.75"
            />
          </svg>

          {row.photos.map((p, i) => {
            const idx = photoIndex++
            return (
              <Polaroid
                key={i}
                index={idx % PHOTO_COUNT}
                swayDelay={p.swayDelay}
                swayDuration={p.swayDuration}
                rotation={p.rotation}
                style={{ left: p.left }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}