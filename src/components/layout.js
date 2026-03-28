/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.com/docs/how-to/querying-data/use-static-query/
 */

import * as React from "react"
import { useStaticQuery, graphql } from "gatsby"
import { useTranslation } from "gatsby-plugin-react-i18next"

import Header from "./header"
import "./layout.css"

const Layout = ({ children }) => {
  const { t } = useTranslation()
  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)

  return (
    <>
      <Header siteTitle={data.site.siteMetadata?.title || `Baghèt Band`} />
      <main>{children}</main>
      <footer
        style={{
          backgroundColor: "var(--color-primary-dark)",
          color: "var(--color-surface)",
          padding: "var(--space-12) var(--space-6)",
          marginTop: "var(--space-20)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <p style={{ marginBottom: "var(--space-4)", fontSize: "var(--text-lg)", fontFamily: "var(--font-heading)" }}>
            {data.site.siteMetadata?.title}
          </p>
          <p style={{ marginBottom: "var(--space-3)", fontSize: "var(--text-sm)", color: "var(--color-secondary-light)" }}>
            {t('site.subtitle')}
          </p>
          <div style={{ marginTop: "var(--space-6)", paddingTop: "var(--space-6)", borderTop: "1px solid rgba(255, 255, 255, 0.2)" }}>
            <p style={{ fontSize: "var(--text-sm)", opacity: 0.8 }}>
              © {new Date().getFullYear()} {data.site.siteMetadata?.title} · {t('footer.rights')}
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Layout
