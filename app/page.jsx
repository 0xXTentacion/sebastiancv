// app/page.jsx
'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { translations } from './i18n';

function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button onClick={handleClick} className="back-to-top">
      ↑
    </button>
  );
}
function TypeWriter({ text, speed = 120 }) {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let i = 1; // empezamos en 1 para usar slice(0, i)
    setDisplayText('');

    const interval = setInterval(() => {
      setDisplayText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <span>{displayText}</span>;
}


export default function HomePage() {
  const [lang, setLang] = useState('es');
  const t = translations[lang];

  return (
    <>
      {/* CABECERA */}
      <header className="hero">
        <div className="hero-content">
          <div className="hero-left">
            <Image
              src="/assets/me_profile.jpeg"
              alt="Foto de perfil"
              className="avatar"
              width={120}
              height={120}
            />
          </div>

          <div className="hero-right">
            {/* Botones de idioma */}
            <div className="lang-switch">
              <button
                type="button"
                onClick={() => setLang('es')}
                className={lang === 'es' ? 'lang-btn active' : 'lang-btn'}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={lang === 'en' ? 'lang-btn active' : 'lang-btn'}
              >
                EN
              </button>
            </div>

            <h1 className="name">
              <TypeWriter text="Sebastián Benítez" />
            </h1>
            <p className="role">{t.role}</p>
            <div className="hero-actions">
              <a href="#experiencia" className="btn ghost">
                {t.buttonExperience}
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENIDO */}
      <main className="layout">
        {/* SIDEBAR */}
        <aside className="sidebar card">
          <section className="block">
            <h2 className="block-title">{t.blockPersonal}</h2>
            <div className="info-row">
              <span className="info-label">{lang === 'es' ? 'Nombre' : 'Name'}</span>
              <span className="info-value">Sebastián Benítez</span>
            </div>
            <div className="info-row">
              <span className="info-label">
                {lang === 'es' ? 'Posición' : 'Position'}
              </span>
              <span className="info-value">
                {lang === 'es' ? 'Becario - Estudiante' : 'Intern - Student'}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">{lang === 'es' ? 'Ciudad' : 'City'}</span>
              <span className="info-value">
                {lang === 'es' ? 'Cali, Colombia' : 'Cali, Colombia'}
              </span>
            </div>
          </section>

          <section className="block">
            <h2 className="block-title">{t.blockContact}</h2>
            <div className="info-row">
              <span className="info-label">{lang === 'es' ? 'Correo' : 'Email'}</span>
              <span className="info-value">
                <a href="mailto:naysebas8@gmail.com">naysebas8@gmail.com</a>
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">{lang === 'es' ? 'Teléfono' : 'Phone'}</span>
              <span className="info-value">
                <a href="tel:+573014452491">+57 301 445 2491</a>
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">LinkedIn</span>
              <span className="info-value">
                <a
                  href="https://www.linkedin.com/in/benitezsebastian"
                  target="_blank"
                  rel="noreferrer"
                >
                  Perfil
                </a>
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Telegram</span>
              <span className="info-value">
                <a href="https://t.me/xtxntacion" target="_blank" rel="noreferrer">
                  @xtxntacion
                </a>
              </span>
            </div>
          </section>

          <section className="block">
            <h2 className="block-title">{t.profileTitle}</h2>
            <p className="about-text">{t.profileText}</p>
          </section>

          <section className="block">
            <h2 className="block-title">{t.blockSkills}</h2>
            <ul className="tags">
              <li>{lang === 'es' ? 'Gestión de inventarios' : 'Inventory Management'}</li>
              <li>{lang === 'es' ? 'Excel básico' : 'Basic Excel'}</li>
              <li>{lang === 'es' ? 'Trabajo en equipo' : 'Teamwork'}</li>
            </ul>
          </section>

          <section className="block">
            <h2 className="block-title">{t.blockReference}</h2>
            <div className="info-row">
              <span className="info-label">
                {lang === 'es' ? 'Nombre' : 'Name'}
              </span>
              <span className="info-value">Nayibe</span>
            </div>
            <div className="info-row">
              <span className="info-label">
                {lang === 'es' ? 'Teléfono' : 'Phone'}
              </span>
              <span className="info-value">
                <a href="tel:+573117876709">+57 311 787 6709</a>
              </span>
            </div>
          </section>
        </aside>

        {/* CONTENIDO PRINCIPAL */}
        <section className="content">
          {/* EXPERIENCIA */}
          <section id="experiencia" className="card section content-card">
            <h2 className="section-title">{t.sectionExperience}</h2>

            <div className="experiencia-item">
              <div className="experiencia-header">
                <div className="experiencia-titulo">
                  {lang === 'es'
                    ? 'Compras e Inventarios'
                    : 'Purchasing and Inventory'}
                </div>
                <div className="experiencia-empresa">
                  Institución Universitaria Antonio José Camacho
                </div>
                <div className="experiencia-periodo">
                  {lang === 'es' ? '2024 - Actualidad' : '2024 - Present'}
                </div>
              </div>
              <div className="experiencia-descripcion">
                <div className="experiencia-subtitulo">
                  {lang === 'es'
                    ? 'Gestión de Bienes e Inventarios'
                    : 'Assets and Inventory Management'}
                </div>
                <ul>
                  {lang === 'es' ? (
                    <>
                      <li>Control de bienes devolutivos y de consumo.</li>
                      <li>Manejo del sistema GESTASOFT.</li>
                      <li>Plaqueteo con códigos de barras.</li>
                      <li>Conciliaciones contables.</li>
                      <li>Apoyo logístico institucional.</li>
                    </>
                  ) : (
                    <>
                      <li>Control of consumable and fixed assets.</li>
                      <li>Use of GESTASOFT inventory system.</li>
                      <li>Asset labeling with barcodes.</li>
                      <li>Support in accounting reconciliations.</li>
                      <li>Institutional logistics support.</li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            <div className="experiencia-item">
              <div className="experiencia-header">
                <div className="experiencia-titulo">
                  {lang === 'es' ? 'Control de Calidad' : 'Quality Control'}
                </div>
                <div className="experiencia-empresa">Pietri S.A.</div>
                <div className="experiencia-periodo">2019 - 2021</div>
              </div>
              <div className="experiencia-descripcion">
                <div className="experiencia-subtitulo">
                  {lang === 'es' ? 'Producción Textil' : 'Textile Production'}
                </div>
                <ul>
                  {lang === 'es' ? (
                    <>
                      <li>Etiquetado y organización.</li>
                      <li>Empaquetado de pedidos.</li>
                      <li>Verificación de calidad.</li>
                      <li>Clasificación por tallas.</li>
                    </>
                  ) : (
                    <>
                      <li>Labeling and product organization.</li>
                      <li>Order packaging.</li>
                      <li>Quality verification of garments.</li>
                      <li>Size classification and sorting.</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </section>

          {/* EDUCACIÓN */}
          <section id="educacion" className="card section content-card">
            <h2 className="section-title">{t.sectionEducation}</h2>

            <div className="educacion-item">
              <div className="educacion-titulo">
                {lang === 'es'
                  ? 'Ingeniería de Sistemas'
                  : 'Systems Engineering'}
              </div>
              <div className="educacion-institucion">
                Institución Universitaria Antonio José Camacho
              </div>
              <div className="educacion-periodo">
                {lang === 'es' ? '2021 - Actualidad' : '2021 - Present'}
              </div>
            </div>

            <div className="educacion-item">
              <div className="educacion-titulo">
                {lang === 'es'
                  ? 'Técnico en Asistencia Administrativa'
                  : 'Administrative Assistance Technician'}
              </div>
              <div className="educacion-institucion">SENA</div>
              <div className="educacion-periodo">2020 - 2021</div>
            </div>
          </section>

          {/* CURSOS Y CERTIFICACIONES */}
          <section id="cursos" className="card section content-card">
            <h2 className="section-title">{t.sectionCourses}</h2>

            <div className="educacion-item">
              <div className="educacion-titulo">
                {lang === 'es'
                  ? 'Apropiación de los conceptos en Ciberseguridad'
                  : 'Cybersecurity Concepts Fundamentals'}
              </div>
              <div className="educacion-institucion">SENA</div>
              <div className="educacion-periodo">2025</div>
            </div>
          </section>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2025 Sebastián Benítez · {t.footerText}</p>
      </footer>

      <BackToTopButton />
    </>
  );
}
