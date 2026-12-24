import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'
import PreloaderWrapper from './components/PreloaderWrapper'
import LenisProvider from './components/LenisProvider'

export const metadata = {
  title: 'Loopx Studio — Strategy-First Branding for Small Brands | Pen, Maharashtra',
  description: 'Loopx Studio small brands ke liye strategy-first identity, packaging aur social design karta hai. Pen, Maharashtra based. Free Brand Check ke liye DM "CHECK" karo.',
  openGraph: {
    title: 'Loopx Studio — Strategy-First Branding for Small Brands | Pen, Maharashtra',
    description: 'Loopx Studio small brands ke liye strategy-first identity, packaging aur social design karta hai. Pen, Maharashtra based. Free Brand Check ke liye DM "CHECK" karo.',
    url: 'https://loopxstudio.vercel.app/',
    siteName: 'Loopx Studio',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
          <PreloaderWrapper>
        <LenisProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
        </LenisProvider>
          </PreloaderWrapper>
      </body>
    </html>
  )
}
