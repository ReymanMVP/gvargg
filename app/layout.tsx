import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: 'Grúas BVargas | Asistencia en Carretera 24h Sevilla',
  description: 'Servicio profesional de grúas y asistencia en carretera en Sevilla. Remolque, traslado de vehículos y reparación de pinchazos. Disponibles 24/7. Base en La Puebla de Cazalla.',
  keywords: 'grúas Sevilla, asistencia en carretera, remolque vehículos, servicio grúa 24 horas, reparación pinchazos, traslado coches Sevilla, BVargas, Puebla de Cazalla',
  generator: 'v0.app',
  openGraph: {
    title: 'Grúas BVargas | Asistencia en Carretera 24h Sevilla',
    description: 'Servicio profesional de grúas y asistencia en carretera en Sevilla. Disponibles 24/7.',
    type: 'website',
    locale: 'es_ES',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1625',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
