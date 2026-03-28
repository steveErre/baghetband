/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `Baghèt Band`,
    description: `Gruppo folkloristico bergamasco dedicato alla riscoperta e valorizzazione della tradizione musicale popolare attraverso la cornamusa bergamasca`,
    author: `Baghèt Band`,
    siteUrl: `https://www.baghetband.it/`,
  },
  plugins: [
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/src/locales`,
        name: `locale`
      }
    },
    {
      resolve: `gatsby-plugin-react-i18next`,
      options: {
        localeJsonSourceName: `locale`,
        languages: [`it`, `en`],
        defaultLanguage: `it`,
        siteUrl: `https://www.baghetband.it/`,
        trailingSlash: 'always',
        i18nextOptions: {
          interpolation: {
            escapeValue: false
          },
          keySeparator: '.',
          nsSeparator: false
        }
      }
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Baghèt Band - Gruppo Folkloristico Bergamasco`,
        short_name: `Baghèt Band`,
        start_url: `/`,
        background_color: `#8B4513`,
        theme_color: `#B8860B`,
        display: `minimal-ui`,
        icon: `src/images/gatsby-icon.png`, // This path is relative to the root of the site.
      },
    },
  ],
}
