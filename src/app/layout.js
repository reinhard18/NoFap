import "./globals.css";

export const metadata = {
  title: "No Fap Counter | Premium Aesthetic",
  description: "A premium, dark-mode counter to track your streak, built with Next.js and pure CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  );
}
