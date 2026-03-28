import * as React from "react"
import { graphql } from "gatsby"
import { useTranslation } from "gatsby-plugin-react-i18next"

import Layout from "../components/layout"
import Seo from "../components/seo"
import Hero from "../components/Hero"
import Section from "../components/Section"
import GalleryGrid from "../components/GalleryGrid"
import VideoEmbed from "../components/VideoEmbed"

const IndexPage = () => {
  const { t } = useTranslation()

  return (
    <Layout>
      <Hero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        quote={t('hero.quote')}
        quoteAuthor={t('hero.quoteAuthor')}
      />

      {/* Chi Siamo Section */}
      <Section id="about" background="light">
        <h2>{t('about.title')}</h2>
        <p>{t('about.intro')}</p>
        <p>{t('about.mission')}</p>
        <p>{t('about.description')}</p>
        <p style={{ marginTop: 'var(--space-6)', fontWeight: 600, color: 'var(--color-primary)' }}>
          {t('about.affiliation')}
        </p>
      </Section>

      {/* Il Baghèt Section */}
      <Section id="baghet" background="defaultBg">
        <h2>{t('baghet.title')}</h2>
        <p>{t('baghet.description')}</p>
        <p>{t('baghet.journey')}</p>
        <p>{t('baghet.method')}</p>
        <p style={{ marginTop: 'var(--space-6)', fontStyle: 'italic', color: 'var(--color-text-light)' }}>
          {t('baghet.artwork')}
        </p>
      </Section>

      {/* Repertorio Section */}
      <Section id="repertoire" background="light">
        <h2>{t('repertoire.title')}</h2>
        <p style={{ marginBottom: 'var(--space-6)', fontSize: 'var(--text-lg)' }}>
          {t('repertoire.intro')}
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-8)', marginTop: 'var(--space-8)' }}>
          <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)', borderLeft: '4px solid var(--color-primary)' }}>
            <h3 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-4)' }}>
              {t('repertoire.medieval.title')}
            </h3>
            <p>{t('repertoire.medieval.items')}</p>
          </div>
          
          <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)', borderLeft: '4px solid var(--color-secondary)' }}>
            <h3 style={{ color: 'var(--color-secondary)', marginBottom: 'var(--space-4)' }}>
              {t('repertoire.sacred.title')}
            </h3>
            <p>{t('repertoire.sacred.items')}</p>
          </div>
          
          <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)', borderLeft: '4px solid var(--color-accent)' }}>
            <h3 style={{ color: 'var(--color-accent)', marginBottom: 'var(--space-4)' }}>
              {t('repertoire.popular.title')}
            </h3>
            <p>{t('repertoire.popular.items')}</p>
          </div>
        </div>
        
        <p style={{ marginTop: 'var(--space-8)', fontSize: 'var(--text-lg)', textAlign: 'center', fontStyle: 'italic' }}>
          {t('repertoire.versatility')}
        </p>
      </Section>

      {/* Gallery Section */}
      <Section id="gallery" background="defaultBg">
        <h2 style={{ textAlign: 'center' }}>{t('gallery.title')}</h2>
        <GalleryGrid />
      </Section>

      {/* Video Section */}
      <Section id="video" background="light">
        <h2 style={{ textAlign: 'center' }}>{t('video.title')}</h2>
        <p style={{ textAlign: 'center', marginBottom: 'var(--space-8)', fontSize: 'var(--text-lg)' }}>
          {t('video.description')}
        </p>
        <VideoEmbed 
          channelId="UCgowfHaY2bNM0E6gXI28EPw"
          title="Baghèt Band YouTube Channel"
        />
      </Section>

      {/* Contacts Section */}
      <Section id="contacts" background="accent">
        <div style={{ textAlign: 'center' }}>
          <h2>{t('contacts.title')}</h2>
          <div style={{ marginTop: 'var(--space-8)' }}>
            <p style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-3)' }}>
              <strong>{t('contacts.email')}:</strong>
            </p>
            <a 
              href="mailto:info@baghetband.it"
              style={{ 
                fontSize: 'var(--text-2xl)', 
                color: 'var(--color-surface)',
                textDecoration: 'none',
                borderBottom: '2px solid var(--color-surface)',
                paddingBottom: 'var(--space-1)'
              }}
            >
              info@baghetband.it
            </a>
          </div>
          <div style={{ marginTop: 'var(--space-10)' }}>
            <p style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-4)' }}>
              <strong>{t('contacts.social')}:</strong>
            </p>
            <a 
              href="https://www.youtube.com/channel/UCgowfHaY2bNM0E6gXI28EPw"
              target="_blank"
              rel="noopener noreferrer"
              style={{ 
                display: 'inline-block',
                padding: 'var(--space-4) var(--space-8)',
                backgroundColor: 'var(--color-surface)',
                color: 'var(--color-primary)',
                textDecoration: 'none',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--text-lg)',
                fontWeight: 600,
                boxShadow: 'var(--shadow-lg)',
                transition: 'all var(--transition-base)',
                fontFamily: 'var(--font-accent)'
              }}
            >
              {t('contacts.youtube')} →
            </a>
          </div>
        </div>
      </Section>
    </Layout>
  )
}

export const Head = () => <Seo />

export const query = graphql`
  query ($language: String!) {
    locales: allLocale(filter: {language: {eq: $language}}) {
      edges {
        node {
          ns
          data
          language
        }
      }
    }
  }
`

export default IndexPage
