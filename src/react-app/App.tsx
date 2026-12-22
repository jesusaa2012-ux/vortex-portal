
import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./App.css";

type Mode = "login" | "register" | "forgot" | "reset";

function App() {
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setMode("reset");
        setMessage("");
        setPassword("");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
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
            "¡Cuenta creada! Revisa tu correo electrónico y confirma tu dirección para activar tu cuenta."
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

        setMessageType("success");
        setMessage("¡Inicio de sesión exitoso! Bienvenido a Vortex.");
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });

        if (error) throw error;

        setMessageType("success");
        setMessage(
          "Si existe una cuenta con ese correo, recibirás un enlace para recuperar tu contraseña. Revisa tu bandeja de entrada."
        );
      } else if (mode === "reset") {
        const { error } = await supabase.auth.updateUser({
          password,
        });

        if (error) throw error;

        setMessageType("success");
        setMessage("¡Contraseña actualizada correctamente! Ya puedes iniciar sesión con tu nueva contraseña.");

        setPassword("");
        setMode("login");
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

  function changeMode(newMode: Mode) {
    setMode(newMode);
    setMessage("");
    setPassword("");
    setShowPassword(false);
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

      {/* ENCABEZADO */}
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

      {/* FORMULARIO */}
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
            {/* NOMBRE DE USUARIO */}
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

            {/* CORREO */}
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

            {/* CONTRASEÑA */}
            {(mode === "login" ||
              mode === "register" ||
              mode === "reset") && (
              <label>
                {mode === "reset"
                  ? "NUEVA CONTRASEÑA"
                  : "CONTRASEÑA"}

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

            {/* MENSAJES */}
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

            {/* BOTÓN PRINCIPAL */}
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

            {/* ENLACES PEQUEÑOS */}
            {mode === "login" && (
              <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px",
                marginTop: "16px",
              }}>
                <button
                  type="button"
                  onClick={() => changeMode("register")}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#ffbd36",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  ¿No tienes cuenta? Regístrate
                </button>

                <button
                  type="button"
                  onClick={() => changeMode("forgot")}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#aaa",
                    cursor: "pointer",
                    fontSize: "11px",
                  }}
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            )}

            {mode === "register" && (
              <button
                type="button"
                onClick={() => changeMode("login")}
                style={{
                  display: "block",
                  margin: "16px auto 0",
                  background: "transparent",
                  border: "none",
                  color: "#ffbd36",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                ¿Ya tienes cuenta? Inicia sesión
              </button>
            )}
          </form>

          {/* VOLVER */}
          {(mode === "forgot" || mode === "reset") && (
            <button
              type="button"
              onClick={() => changeMode("login")}
              style={{
                display: "block",
                margin: "18px auto 0",
                background: "transparent",
                border: "none",
                color: "#aaa",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              ← Volver al inicio de sesión
            </button>
          )}

          <div className="secure">
            <span>◈</span> ACCESO SEGURO · VORTEX PORTAL
          </div>
        </div>
      </section>

      {/* PIE DE PÁGINA */}
      <footer>
        <span>© 2026 VORTEX PORTAL</span>
        <span>POWERED BY VORTEX</span>
      </footer>
    </main>
  );
}

export default App;
