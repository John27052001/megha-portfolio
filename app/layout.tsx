import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Megha John Babu | Software Engineer',
  description:
    'Software Engineer and Full-Stack Developer building reliable web applications, backend APIs, and real-time systems.',
  keywords: [
    'Megha John Babu',
    'Software Engineer',
    'Full-Stack Developer',
    'React',
    'Next.js',
    'Node.js',
    'TypeScript',
    'NestJS',
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
