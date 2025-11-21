import './globals.css'
import ReduxProvider from './providers/ReduxProvider'

export const metadata = {
  title: 'Yatri Booking Form',
  description: 'Booking Form using Next.js + Redux + CSS',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  )
}