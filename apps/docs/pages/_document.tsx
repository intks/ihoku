import type { ComponentType, ReactElement } from 'react'
import type { AppProps } from 'next/app'
import Document, { Head, Html, Main, NextScript } from 'next/document'
import type { DocumentContext, DocumentInitialProps } from 'next/document'
import type { EmotionCache } from '@emotion/cache'
import createEmotionServer from '@emotion/server/create-instance'

import createEmotionCache from '../createEmotionCache'
import { inter, jetbrainsMono } from '../fonts'

interface EmotionDocumentProps extends DocumentInitialProps {
  emotionStyleTags: ReactElement[]
}

type DocsAppProps = AppProps & {
  emotionCache?: EmotionCache
}

export default class DocsDocument extends Document<EmotionDocumentProps> {
  render() {
    return (
      <Html lang='en' className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <Head>
          <meta name='emotion-insertion-point' content='' />
          {this.props.emotionStyleTags}
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

DocsDocument.getInitialProps = async (ctx: DocumentContext) => {
  const originalRenderPage = ctx.renderPage
  const cache = createEmotionCache()
  const { extractCriticalToChunks } = createEmotionServer(cache)

  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: (App) => {
        const DocsApp = App as ComponentType<DocsAppProps>
        const EnhanceApp = (props: DocsAppProps) => <DocsApp {...props} emotionCache={cache} />
        return EnhanceApp
      },
    })

  const initialProps = await Document.getInitialProps(ctx)
  const emotionStyles = extractCriticalToChunks(initialProps.html)
  const emotionStyleTags = emotionStyles.styles.map((style) => (
    <style
      data-emotion={`${style.key} ${style.ids.join(' ')}`}
      key={style.key}
      dangerouslySetInnerHTML={{ __html: style.css }}
    />
  ))

  return {
    ...initialProps,
    emotionStyleTags,
  }
}
