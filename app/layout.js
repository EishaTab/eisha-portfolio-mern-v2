import './globals.css'
export const metadata = {
  title: 'Eisha Tabassum | MERN Stack Developer',
  description: 'Portfolio of Eisha Tabassum — MERN Stack Developer, Lahore Pakistan',
}
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
