
import { useState } from "react";
import { supabase } from "./supabase";
import "./App.css";

function App() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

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

        if (data.user && !data.session) {
          setMessageType("success");
          setMessage(
            "¡Cuenta creada! Revisa tu correo electrónico y confirma tu dirección para activar tu cuenta."
          );
        } else {
          setMessageType("success");
          setMessage("¡Tu cuenta ha sido creada correctamente!");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        setMessageType("success");
        setMessage("¡Inicio de sesión exitoso! Bienvenido a Vortex.");
      }
    } catch (error) {
      setMessageType("error");

      const errorMessage =
        error instanceof Error
          ? error.message
          : "Ha ocurrido un error inesperado.";

      setMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  function changeMode(newMode: "login" | "register") {
    setMode(newMode);
    setMessage("");
  }

  return (
    <main className="vortex">

      {/* VIDEO DE FONDO */}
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

      <div className="background-glow">
        <div className="accretion-disk" />
        <div className="lensing-arc" />
        <div className="lower-arc" />
      </div>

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
            ) : (
              <>Crea tu <span>cuenta.</span></>
            )}
          </h1>

          <p className="subtitle">
            {mode === "login"
              ? "Accede a tu espacio dentro del universo Vortex."
              : "Únete al universo Vortex y crea tu cuenta."}
          </p>

          <div className="tabs">
            <button
              type="button"
              className={mode === "login" ? "active" : ""}
              onClick={() => changeMode("login")}
            >
              Iniciar sesión
            </button>

            <button
              type="button"
              className={mode === "register" ? "active" : ""}
              onClick={() => changeMode("register")}
            >
              Registrarse
            </button>
          </div>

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

            <label>
              CONTRASEÑA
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
                  : "CREAR MI CUENTA"}

              <span>→</span>
            </button>
          </form>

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
