import * as React from "react"
import * as styles from "./Section.module.css"

const Section = ({ id, children, background = "defaultBg", className = "" }) => {
  return (
    <section 
      id={id}
      className={`${styles.section} ${styles[background]} ${className}`}
    >
      <div className={styles.container}>
        {children}
      </div>
    </section>
  )
}

export default Section
