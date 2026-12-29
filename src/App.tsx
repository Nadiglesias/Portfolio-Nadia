
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* CABECERA Y NAVEGACIÓN */}
      <header className="navbar">
        <a href="#inicio" className="logo">
          Nadia<span>.</span>
        </a>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#formacion">Formación</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a href="#contacto" className="contact-button">
          Hablemos
        </a>
      </header>

      <main>

        {/* INICIO */}
        <section className="hero" id="inicio">
          <div className="hero-content">

            <span className="availability">
              <span className="availability-dot"></span>
              Disponible para nuevas oportunidades
            </span>

            <p className="intro">¡Hola! Soy Nadia Iglesias</p>

            <h1>
              Desarrolladora{' '}
              <span>Frontend Junior.</span>
            </h1>

            <p className="hero-description">
              Me apasiona crear experiencias digitales atractivas,
              funcionales y accesibles. Transformo ideas en
              aplicaciones web utilizando tecnologías modernas.
            </p>

            <div className="hero-buttons">
              <a href="#proyectos" className="primary-button">
                Ver mis proyectos →
              </a>

              <a href="#contacto" className="secondary-button">
                Contactar
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Nadiglesias"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/nadia-iglesias-7ab8171b6/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>

          </div>

          <div className="hero-image">
            <div className="photo-frame">
              <img
                src="/images/nadia.jpeg"
                alt="Nadia Iglesias, desarrolladora frontend junior"
              />
            </div>

            <div className="decoration decoration-one"></div>
            <div className="decoration decoration-two"></div>
          </div>
        </section>

        {/* SOBRE MÍ */}
        <section className="about" id="sobre-mi">

          <div className="section-heading">
            <span className="section-label">
              CONÓCEME UN POCO MÁS
            </span>

            <h2>
              Sobre <span>mí</span>
            </h2>
          </div>

          <div className="about-content">

            <div className="about-text">
              <h3>¡Encantada de conocerte!</h3>

              <p>
                Soy Nadia Iglesias, desarrolladora web junior
                especializada en frontend. Actualmente estoy
                cursando el Grado Superior en Desarrollo de
                Aplicaciones Web y realizando mis prácticas.
              </p>

              <p>
                Me interesa especialmente el desarrollo de
                interfaces web modernas, intuitivas y accesibles.
                Disfruto transformando ideas en experiencias
                digitales y aprendiendo nuevas tecnologías.
              </p>

              <p>
                Mi formación en Educación Primaria y mi Máster
                en Innovación Educativa también me han permitido
                desarrollar habilidades de comunicación,
                organización y trabajo en equipo.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">✦</div>

              <h3>Mi objetivo profesional</h3>

              <p>
                Incorporarme a un equipo de desarrollo donde
                pueda aportar mis conocimientos, participar
                en proyectos reales y seguir creciendo como
                desarrolladora frontend.
              </p>

              <div className="about-tags">
                <span>Creatividad</span>
                <span>Aprendizaje</span>
                <span>Trabajo en equipo</span>
              </div>
            </div>

          </div>
        </section>

        {/* HABILIDADES */}
        <section className="skills" id="habilidades">

          <div className="section-heading">
            <span className="section-label">
              MI CAJA DE HERRAMIENTAS
            </span>

            <h2>
              Mis <span>habilidades</span>
            </h2>

            <p>
              Tecnologías y herramientas que utilizo para
              desarrollar aplicaciones web.
            </p>
          </div>

          <div className="skills-grid">

            <div className="skill-card">
              <div className="skill-icon">⌘</div>
              <h3>Frontend</h3>
              <p>Desarrollo de interfaces web</p>

              <div className="skill-tags">
                <span>HTML5</span>
                <span>CSS3</span>
                <span>JavaScript</span>
                <span>TypeScript</span>
                <span>React</span>
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon">⚙</div>
              <h3>Backend</h3>
              <p>Lógica y desarrollo de aplicaciones</p>

              <div className="skill-tags">
                <span>PHP</span>
                <span>Java</span>
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon">▤</div>
              <h3>Bases de datos</h3>
              <p>Gestión y almacenamiento de información</p>

              <div className="skill-tags">
                <span>MySQL</span>
                <span>SQL</span>
              </div>
            </div>

            <div className="skill-card">
              <div className="skill-icon">⌘</div>
              <h3>Herramientas</h3>
              <p>Entorno de desarrollo y colaboración</p>

              <div className="skill-tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>Vite</span>
                <span>VS Code</span>
              </div>
            </div>

          </div>
        </section>

        {/* PROYECTOS */}
        <section className="projects" id="proyectos">

          <div className="section-heading">
            <span className="section-label">MI TRABAJO</span>

            <h2>
              Proyectos <span>destacados</span>
            </h2>

            <p>
              Una selección de proyectos en los que he aplicado mis
              conocimientos de desarrollo web, tanto individualmente
              como en equipo.
            </p>
          </div>

          <div className="projects-grid">

            {/* DAVANTDENT */}
            <article className="project-card">

              <div className="project-visual real-project-visual">
                <img
                  src="/images/davantdent.jpeg"
                  alt="Captura real de la aplicación DavantDent"
                />
              </div>

              <div className="project-info">
                <span className="project-category">
                  APLICACIÓN WEB · FRONTEND
                </span>

                <h3>DavantDent</h3>

                <p>
                  Aplicación de gestión de citas odontológicas con
                  operaciones de creación, consulta, edición y
                  cancelación, calendario interactivo, validaciones
                  y diseño adaptable.
                </p>

                <div className="project-tags">
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>JavaScript</span>
                </div>

                <div className="project-actions">
                  <a
                    href="https://github.com/Nadiglesias/DavantDent"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Ver código en GitHub ↗
                  </a>
                </div>
              </div>
            </article>

            {/* TIENDA DE ZAPATILLAS */}
            <article className="project-card">

              <div className="project-visual real-project-visual">
                <img
                  src="/images/tienda-zapatillas.jpeg"
                  alt="Captura real de la tienda online de zapatillas"
                />
              </div>

              <div className="project-info">
                <span className="project-category">
                  E-COMMERCE · FULL STACK
                </span>

                <h3>Tienda online de zapatillas</h3>

                <p>
                  Tienda online desarrollada con PHP y MySQL. Incluye
                  registro y autenticación, gestión de sesiones,
                  catálogo de productos, carrito de compra y
                  confirmación de pedidos.
                </p>

                <div className="project-tags">
                  <span>PHP</span>
                  <span>MySQL</span>
                  <span>HTML</span>
                  <span>CSS</span>
                </div>

                <div className="project-actions">
                  <a
                    href="https://github.com/Nadiglesias/tienda_zapatillas"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Ver código en GitHub ↗
                  </a>
                </div>
              </div>
            </article>

            {/* VAIVÉN */}
            <article className="project-card">

              <div className="project-visual real-project-visual">
                <img
                  src="/images/vaiven.jpeg"
                  alt="Captura real de la web Vaivén"
                />
              </div>

              <div className="project-info">
                <span className="project-category">
                  PROYECTO COLABORATIVO · PRSALUD
                </span>

                <h3>Vaivén – Propuesta digital</h3>

                <p>
                  Proyecto colaborativo de desarrollo web relacionado
                  con una propuesta digital sobre salud mental.
                  Una experiencia que combina diseño, contenidos
                  informativos y desarrollo web.
                </p>

                <div className="project-tags">
                  <span>React</span>
                  <span>TypeScript</span>
                  <span>Vite</span>
                  <span>CSS</span>
                </div>

                <div className="project-actions">
                  <a
                    href="https://thriving-chaja-92d4a6.netlify.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Ver propuesta online ↗
                  </a>

                  <span className="private-project">
                    Código fuente privado
                  </span>
                </div>
              </div>
            </article>

          </div>
        </section>

        {/* FORMACIÓN */}
        <section className="education" id="formacion">

          <div className="section-heading">
            <span className="section-label">MI RECORRIDO</span>

            <h2>
              Formación <span>académica</span>
            </h2>
          </div>

          <div className="education-list">

            <article className="education-item">
              <span className="education-year">
                2025 – ACTUALIDAD
              </span>

              <div>
                <h3>
                  Grado Superior en Desarrollo de Aplicaciones Web
                </h3>
                <p>MEDAC – Davante · En prácticas</p>
              </div>
            </article>

            <article className="education-item">
              <span className="education-year">
                2022 – 2024
              </span>

              <div>
                <h3>Máster en Innovación Educativa</h3>
                <p>Universidad de La Rioja</p>
              </div>
            </article>

            <article className="education-item">
              <span className="education-year">
                2016 – 2020
              </span>

              <div>
                <h3>Grado en Educación Primaria</h3>
                <p>Universidad de Huelva</p>
              </div>
            </article>

          </div>
        </section>

        {/* CONTACTO */}
        <section className="contact" id="contacto">

          <div className="contact-panel">

            <span className="section-label">
              ¿HABLAMOS?
            </span>

            <h2>
              Construyamos algo <span>juntos.</span>
            </h2>

            <p>
              Estoy buscando una oportunidad para seguir creciendo
              como desarrolladora frontend y aportar a proyectos reales.
            </p>

            <div className="contact-actions">

              <a
                href="mailto:nadia.id10@hotmail.com"
                className="primary-button"
              >
                Enviarme un email ↗
              </a>

              <a
                href="https://github.com/Nadiglesias"
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/nadia-iglesias-7ab8171b6/"
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                LinkedIn ↗
              </a>

              <a
                href="/cv-nadia-iglesias.pdf"
                download="CV-Nadia-Iglesias.pdf"
                className="secondary-button"
              >
                Descargar mi CV ↓
              </a>

            </div>
          </div>
        </section>

      </main>

      {/* PIE DE PÁGINA */}
      <footer className="site-footer">

        <a href="#inicio" className="logo">
          Nadia<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} Nadia Iglesias · Portfolio personal
        </p>

        <div className="footer-social">
          <a
            href="https://github.com/Nadiglesias"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/nadia-iglesias-7ab8171b6/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

      </footer>

    </div>
  )
}

export default App
