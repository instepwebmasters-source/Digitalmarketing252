import './globals.css'
import LayoutClient from './LayoutClient'

export const metadata = {
  title: 'Digital Marketing | Portfolio',
  description: 'Digital Marketing Expert',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      </head>
      <body>
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  )
}
