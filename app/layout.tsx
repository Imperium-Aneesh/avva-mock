export const metadata = { title: "Avva Mockups", description: "Caregiver app, manager dashboard, and email newsletter" }

import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
