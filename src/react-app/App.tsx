
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import "./App.css";

type Mode = "login" | "register" | "forgot" | "reset";

function App() {
  const [mode, setMode] = useState<Mode>("login");
  const [session, setSession] = useState<Session | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  // Recuperar sesión y escuchar cambios de autenticación
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);

      if (event === "PASSWORD_RECOVERY") {
        setMode("reset");
        setMessage("");
        setPassword("");
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { username },
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        setMessageType("success");

        if (data.user && !data.session) {
          setMessage(
            "¡Cuenta creada! Revisa tu correo y confirma tu dirección para activar tu cuenta."
          );
        } else {
          setMessage("¡Tu cuenta ha sido creada correctamente!");
        }
      } else if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });

        if (error) throw error;

        setMessageType("success");
        setMessage(
          "Si existe una cuenta con ese correo, recibirás un enlace para recuperar tu contraseña."
        );
      } else if (mode === "reset") {
        const { error } = await supabase.auth.updateUser({ password });

        if (error) throw error;

        await supabase.auth.signOut();

        setMessageType("success");
        setMessage("¡Contraseña actualizada! Ya puedes iniciar sesión.");
        setPassword("");
        setMode("login");
      }
    } catch (error) {
      setMessageType("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Ha ocurrido un error inesperado."
      );
    } finally {
      setLoading(false);
    }
  }

  function changeMode(newMode: Mode) {
    setMode(newMode);
    setMessage("");
    setPassword("");
    setShowPassword(false);
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessageType("error");
      setMessage(error.message);
    } else {
      setMode("login");
      setMessage("");
      setEmail("");
      setPassword("");
    }
  }

  const displayName =
    session?.user.user_metadata?.username ||
    session?.user.email?.split("@")[0] ||
    "Usuario";

  // PÁGINA PRINCIPAL DESPUÉS DEL INICIO DE SESIÓN
  if (session && mode !== "reset") {
    return (
      <main className="portal">
        <header className="portal-topbar">
          <div className="brand">
            <div className="brand-icon">V</div>
            <span>
              VORTEX<span className="brand-light"> PORTAL</span>
            </span>
          </div>

          <div className="portal-account">
            <span className="portal-online">
              <span className="status-dot" />
              EN LÍNEA
            </span>

            <span className="portal-username">
              ◉ {displayName}
            </span>

            <button
              className="portal-logout"
              onClick={handleLogout}
            >
              ↪ Cerrar sesión
            </button>
          </div>
        </header>

        <section className="portal-content">
          <div className="portal-hero">
            <div className="portal-eyebrow">WELCOME TO THE FUTURE</div>

            <h1>
              Bienvenido al
              <br />
              universo <span>Vortex.</span>
            </h1>

            <p>
              Descubre Vortex Launcher, una nueva forma de disfrutar
              tus herramientas y experiencias.
            </p>
          </div>

          <section className="launcher-panel">
            <div className="launcher-symbol">V</div>

            <div className="launcher-info">
              <div className="launcher-heading">
                <h2>VORTEX LAUNCHER</h2>
                <span className="coming-soon">PRÓXIMAMENTE</span>
              </div>

              <p>
                Tu acceso rápido a todas las herramientas, funciones
                y experiencias de Vortex, en un solo lugar.
              </p>

              <div className="launcher-features">
                <span>✦ Rendimiento superior</span>
                <span>◇ Diseño futurista</span>
                <span>⚙ Actualizaciones constantes</span>
              </div>
            </div>

            <div className="download-area">
              <button className="download-button" disabled>
                ↓ DESCARGAR VORTEX LAUNCHER
              </button>

              <span>El instalador estará disponible próximamente.</span>
            </div>
          </section>

          <section className="social-section">
            <div className="section-heading">
              <h2>Nuestras redes</h2>
              <p>Síguenos en nuestras redes oficiales.</p>
            </div>

            <div className="social-grid">
              {/* DISCORD OFICIAL VORTECH */}
              <a
                className="social-card"
                href="https://discord.gg/e7rzBzgEa"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className="social-icon">◉</span>
                <div>
                  <h3>Discord</h3>
                  <p>Únete a nuestra comunidad</p>
                  <small>UNIRSE AL SERVIDOR ↗</small>
                </div>
              </a>

              {/* YOUTUBE OFICIAL VORTECHX */}
              <a
                className="social-card"
                href="https://www.youtube.com/@Vortechx-official"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className="social-icon">▶</span>
                <div>
                  <h3>YouTube</h3>
                  <p>Suscríbete a nuestro canal</p>
                  <small>VISITAR CANAL ↗</small>
                </div>
              </a>

              {/* TIKTOK OFICIAL VORTECHX */}
              <a
                className="social-card"
                href="https://www.tiktok.com/@official.vortechx"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className="social-icon">♪</span>
                <div>
                  <h3>TikTok</h3>
                  <p>Síguenos en TikTok</p>
                  <small>VISITAR PERFIL ↗</small>
                </div>
              </a>

              {/* INSTAGRAM OFICIAL VORTECHX */}
              <a
                className="social-card"
                href="https://www.instagram.com/official.vortechx/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className="social-icon">◎</span>
                <div>
                  <h3>Instagram</h3>
                  <p>Síguenos en Instagram</p>
                  <small>VISITAR PERFIL ↗</small>
                </div>
              </a>
            </div>
          </section>
        </section>

        <footer className="portal-footer">
          <span>© 2026 VORTEX PORTAL</span>
          <span>POWERED BY VORTEX</span>
        </footer>
      </main>
    );
  }

  // PANTALLA DE ACCESO Y REGISTRO
  return (
    <main className="vortex">
      <video
        className="background-video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>

      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">V</div>
          <span>
            VORTEX<span className="brand-light"> PORTAL</span>
          </span>
        </div>

        <span className="status">
          <span className="status-dot" /> SYSTEM ONLINE
        </span>
      </header>

      <section className="login-area">
        <div className="login-card">
          <div className="orb">V</div>

          <div className="eyebrow">WELCOME TO THE FUTURE</div>

          <h1>
            {mode === "login" ? (
              <>Bienvenido de <span>vuelta.</span></>
            ) : mode === "register" ? (
              <>Crea tu <span>cuenta.</span></>
            ) : mode === "forgot" ? (
              <>Recupera tu <span>cuenta.</span></>
            ) : (
              <>Nueva <span>contraseña.</span></>
            )}
          </h1>

          <p className="subtitle">
            {mode === "login"
              ? "Accede a tu espacio dentro del universo Vortex."
              : mode === "register"
                ? "Únete al universo Vortex y crea tu cuenta."
                : mode === "forgot"
                  ? "Escribe tu correo y te enviaremos un enlace de recuperación."
                  : "Establece una nueva contraseña para tu cuenta."}
          </p>

          <form onSubmit={handleSubmit}>
            {mode === "register" && (
              <label>
                NOMBRE DE USUARIO
                <input
                  type="text"
                  placeholder="Tu nombre de usuario"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  minLength={3}
                />
              </label>
            )}

            {mode !== "reset" && (
              <label>
                CORREO ELECTRÓNICO
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
            )}

            {(mode === "login" ||
              mode === "register" ||
              mode === "reset") && (
              <label>
                {mode === "reset" ? "NUEVA CONTRASEÑA" : "CONTRASEÑA"}

                <div className="password-box">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />

                  <button
                    type="button"
                    className="show-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Ocultar" : "Mostrar"}
                  </button>
                </div>
              </label>
            )}

            {mode === "register" && (
              <p className="terms">
                Al registrarte aceptas las condiciones de Vortex Portal.
              </p>
            )}

            {message && (
              <div
                role="status"
                style={{
                  padding: "12px",
                  borderRadius: "9px",
                  fontSize: "11px",
                  lineHeight: 1.6,
                  background:
                    messageType === "success" ? "#153b3044" : "#4b202044",
                  border:
                    messageType === "success"
                      ? "1px solid #51e6a155"
                      : "1px solid #ff686855",
                  color: messageType === "success" ? "#79e9b4" : "#ff8585",
                }}
              >
                {message}
              </div>
            )}

            <button
              className="submit-button"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "PROCESANDO..."
                : mode === "login"
                  ? "ENTRAR A VORTEX"
                  : mode === "register"
                    ? "CREAR MI CUENTA"
                    : mode === "forgot"
                      ? "ENVIAR ENLACE"
                      : "ACTUALIZAR CONTRASEÑA"}

              <span>→</span>
            </button>

            {mode === "login" && (
              <div className="auth-links">
                <button type="button" onClick={() => changeMode("register")}>
                  ¿No tienes cuenta? Regístrate
                </button>

                <button type="button" onClick={() => changeMode("forgot")}>
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            )}

            {mode === "register" && (
              <button
                className="auth-back"
                type="button"
                onClick={() => changeMode("login")}
              >
                ¿Ya tienes cuenta? Inicia sesión
              </button>
            )}
          </form>

          {(mode === "forgot" || mode === "reset") && (
            <button
              className="auth-back"
              type="button"
              onClick={() => changeMode("login")}
            >
              ← Volver al inicio de sesión
            </button>
          )}

          <div className="secure">
            <span>◈</span> ACCESO SEGURO · VORTEX PORTAL
          </div>
        </div>
      </section>

      <footer>
        <span>© 2026 VORTEX PORTAL</span>
        <span>POWERED BY VORTEX</span>
      </footer>
    </main>
  );
}

export default App;
