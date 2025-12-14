import './globals.css'

export const metadata = {
  title: 'Sebastián Benítez | CV Ingeniería de Sistemas – Cali',
  description: 'Estudiante de Ingeniería de Sistemas en Cali. Experiencia en inventarios, asistencia administrativa y tecnologías web. Perfil profesional actualizado y bilingüe.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
