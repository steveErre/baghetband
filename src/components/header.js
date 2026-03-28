import * as React from "react"
import { Link } from "gatsby-plugin-react-i18next"
import { useTranslation } from "gatsby-plugin-react-i18next"
import LanguageSwitcher from "./LanguageSwitcher"
import * as styles from "./header.module.css"

const Header = ({ siteTitle }) => {
  const { t } = useTranslation()
  const [isScrolled, setIsScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (e, id) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          {siteTitle}
        </Link>
        <nav className={styles.nav}>
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className={styles.navLink}>
            {t('nav.about')}
          </a>
          <a href="#baghet" onClick={(e) => scrollToSection(e, 'baghet')} className={styles.navLink}>
            {t('nav.baghet')}
          </a>
          <a href="#repertoire" onClick={(e) => scrollToSection(e, 'repertoire')} className={styles.navLink}>
            {t('nav.repertoire')}
          </a>
          <a href="#gallery" onClick={(e) => scrollToSection(e, 'gallery')} className={styles.navLink}>
            {t('nav.gallery')}
          </a>
          <a href="#video" onClick={(e) => scrollToSection(e, 'video')} className={styles.navLink}>
            {t('nav.video')}
          </a>
          <a href="#contacts" onClick={(e) => scrollToSection(e, 'contacts')} className={styles.navLink}>
            {t('nav.contacts')}
          </a>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  )
}

export default Header
