export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>🌊 Ocean Project</title>
      </head>
      <body>
        <header>🌊 Ocean Blue Website</header>
        <main className="container">{children}</main>
        <div className="wave"></div>
        <footer>© 2025 Ocean Project. Designed with 🌊 love.</footer>
      </body>
    </html>
  );
}
