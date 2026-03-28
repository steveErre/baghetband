import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"
import * as styles from "./Hero.module.css"

const Hero = ({ title, subtitle, quote, quoteAuthor }) => {
  return (
    <div className={styles.hero}>
      <div className={styles.imageWrapper}>
        <StaticImage
          src="../images/hero.jpg"
          alt="Baghèt Band"
          layout="fullWidth"
          className={styles.heroImage}
          quality={90}
        />
        <div className={styles.overlay}></div>
      </div>
      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
        {quote && (
          <blockquote className={styles.quote}>
            <p>"{quote}"</p>
            {quoteAuthor && <cite>— {quoteAuthor}</cite>}
          </blockquote>
        )}
      </div>
    </div>
  )
}

export default Hero
