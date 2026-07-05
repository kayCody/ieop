import '../styles/globals.css';
import { TopNavDescription, Navbar, WebFooter } from '@/components';
import Head from 'next/head';

export default function RootLayout({children}) {
  return (
  //  <>
  //   <Head>
  //     <meta charSet="UTF-8" />
  //     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  //     <meta name="description" content="Intensive Educational Opportunity Programme (IEOP) - Empowering indiviuals with already aquired skill and non- skills through intensive educational trainning and workshops." />
  //     <meta name="keywords" content="IEOP, Education, Opportunity, Programme, Students, Learning, Workshops, Training, courses" />
  //     <meta name="author" content="IEOP Team" />
  //     <meta property="og:title" content="Intensive Educational Opportunity Programme (IEOP)" />
  //     <meta property="og:description" content="Empowering indiviuals with already aquired skills and non - skilled through intensive educational trainning and workshops." />
  //     <meta property="og:type" content="website" />
  //     <link rel="apple-touch-icon" href="/logo.png" />
  //     <link rel="icon" href="/logo.ico" />
  //     <title>Intensive Educational Opportunity Programme (IEOP)</title>
  //   </Head>
  //   <body>
  //     <main className=''>{children}</main>
  //   </body>
                  // </>}}
  <html lang="en">
  <Head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="Intensive Educational Opportunity Programme (IEOP) - Empowering indiviuals with already aquired skill and non- skills through intensive educational trainning and workshops." />
      <meta name="keywords" content="IEOP, Education, Opportunity, Programme, Students, Learning, Workshops, Training, courses" />
      <meta name="author" content="IEOP Team" />
      <meta property="og:title" content="Intensive Educational Opportunity Programme (IEOP)" />
      <meta property="og:description" content="Empowering indiviuals with already aquired skills and non - skilled through intensive educational trainning and workshops." />
      <meta property="og:type" content="website" />
      {/* google fonts apis link */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=lightbulb_2" />
        {/* Google Icons (Material Icons) */}
      <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
      <link rel="apple-touch-icon" href="/logo.png" />
      <link rel="icon" href="/logo.ico" />
      {/* cdn for flaticon */}
      <link rel='stylesheet' href='https://cdn-uicons.flaticon.com/2.6.0/uicons-solid-straight/css/uicons-solid-straight.css'></link>
      <title>Intensive Educational Opportunity Programme (IEOP)</title>
    </Head>
  <body className='flex flex-col min-h-screen'>
    <TopNavDescription />
    <Navbar />
    <main className='flex-grow'>{children}</main>
    <WebFooter/>
  </body>
</html>
  )
}