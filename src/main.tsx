import ReactDOM from "react-dom/client";
import App from "./App";

// CSS: Solo variables globales y layouts
import "./styles.css";
import "./styles/layouts.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  // StrictMode desactivado temporalmente en desarrollo
  // En producción no afecta porque Vite lo maneja automáticamente
  <App />
);
