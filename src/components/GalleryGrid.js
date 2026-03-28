import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"
import * as styles from "./GalleryGrid.module.css"

const GalleryGrid = () => {
  return (
    <div className={styles.gallery}>
      <div className={styles.item}>
        <StaticImage
          src="../images/gallery/1.jpg"
          alt="Baghèt Band performance 1"
          className={styles.image}
          quality={85}
        />
      </div>
      <div className={styles.item}>
        <StaticImage
          src="../images/gallery/2.jpg"
          alt="Baghèt Band performance 2"
          className={styles.image}
          quality={85}
        />
      </div>
      <div className={styles.item}>
        <StaticImage
          src="../images/gallery/3.jpg"
          alt="Baghèt Band performance 3"
          className={styles.image}
          quality={85}
        />
      </div>
      <div className={styles.item}>
        <StaticImage
          src="../images/gallery/4.jpg"
          alt="Baghèt Band performance 4"
          className={styles.image}
          quality={85}
        />
      </div>
      <div className={styles.item}>
        <StaticImage
          src="../images/gallery/5.jpg"
          alt="Baghèt Band performance 5"
          className={styles.image}
          quality={85}
        />
      </div>
      <div className={styles.item}>
        <StaticImage
          src="../images/gallery/6.jpg"
          alt="Baghèt Band performance 6"
          className={styles.image}
          quality={85}
        />
      </div>
    </div>
  )
}

export default GalleryGrid
