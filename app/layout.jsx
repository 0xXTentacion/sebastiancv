// app/layout.jsx
export const metadata = {
  title: 'CV | Sebastián Benítez',
  description: 'CV profesional de Sebastián Benítez',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
