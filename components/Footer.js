// components/Footer.js
export default function Footer() {
  return (
    <footer className="footer">
      <small>© 2026 山田 太郎</small>
    </footer>
  )
}

// app/layout.js（<body> の中、{children} の下に追加）
import Footer from '@/components/Footer'

// ...
<body>
  <Header />
  {children}
  <Footer />
</body>
