import * as React from "react"
import { Link, useI18next } from "gatsby-plugin-react-i18next"
import * as styles from "./LanguageSwitcher.module.css"

const LanguageSwitcher = () => {
  const { languages, originalPath, language } = useI18next()

  return (
    <div className={styles.switcher}>
      {languages.map((lng) => (
        <Link
          key={lng}
          to={originalPath}
          language={lng}
          className={`${styles.link} ${lng === language ? styles.active : ''}`}
        >
          {lng.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}

export default LanguageSwitcher
