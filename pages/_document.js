import { Html, Head, Main, NextScript } from 'next/document'
export default function Document(){
  return (
    <Html lang="fa" dir="rtl">
      <Head>
        <meta name="theme-color" content="#7c43da" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icons/icon-192.png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
