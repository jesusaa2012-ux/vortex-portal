
import { useState } from "react";
import "./App.css";

function App() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="vortex">
      <div className="background-glow" />

      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">V</div>
          <span>VORTEX<span className="brand-light"> PORTAL</span></span>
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
              className={mode === "login" ? "active" : ""}
              onClick={() => setMode("login")}
            >
              Iniciar sesión
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => setMode("register")}
            >
              Registrarse
            </button>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            {mode === "register" && (
              <label>
                NOMBRE DE USUARIO
                <input
                  type="text"
                  placeholder="Tu nombre de usuario"
                  required
                />
              </label>
            )}

            <label>
              CORREO ELECTRÓNICO
              <input
                type="email"
                placeholder="tu@correo.com"
                required
              />
            </label>

            <label>
              CONTRASEÑA
              <div className="password-box">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••"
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

            <button className="submit-button" type="submit">
              {mode === "login" ? "ENTRAR A VORTEX" : "CREAR MI CUENTA"}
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
