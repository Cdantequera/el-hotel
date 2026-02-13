
import { signInWithPopup, signOut as firebaseSignOut } from "firebase/auth";
import { auth, googleProvider } from "../config/firebase";
import axios from "axios"; // Importamos Axios

class GoogleAuthService {
  
  async loginWithGoogle() {
    try {
      // 1. Login con Firebase (Google)
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // 2. Preparar datos para TU Backend (Node.js)
      // Separamos nombre y apellido si es posible
      const nameParts = (user.displayName || "").split(" ");
      const firstName = nameParts[0] || "User";
      const lastName = nameParts.slice(1).join(" ") || "Google";

      const backendPayload = {
        email: user.email,
        name: firstName,
        surname: lastName,
        googleId: user.uid
      };

      // 3. Enviar a TU Backend para obtener la Cookie HTTP-Only
      // Ajusta la URL si tu backend no está en localhost:4000
      const response = await axios.post("http://localhost:4000/api/v1/auth/google", backendPayload, {
        withCredentials: true // ¡MUY IMPORTANTE! Permite recibir y guardar la cookie
      });

      if (response.data.ok) {
        // 4. Guardar datos de usuario (sin token) en localStorage para la UI
        const userData = response.data.user;
        localStorage.setItem("user", JSON.stringify(userData));
        return userData;
      } else {
        throw new Error("Error en el backend del hotel");
      }

    } catch (error) {
      // Manejo de errores 
      console.error(error);
      throw new Error(this.getErrorMessage(error.code || "unknown"));
    }
  }

  //metodo para logout de google
  async logout() {
    try {
      if (auth.currentUser) {
        await firebaseSignOut(auth);
      }
    } catch (error) {
      error("Error al cerrar sesión de Google: ", Error);
    }
  }


  // Método para manejar los errores de google
  getErrorMessage(errorCode) {
    switch (errorCode) {
      case "auth/popup-closed-by-user":
        return "Login cancelado por el usuario";
      case "auth/popup-blocked":
        return "Popup bloqueado. Permite popups para este sitio";
      case "auth/network-request-failed":
        return "Error de conexión. Verifica tu internet";
      case "auth/too-many-requests":
        return "Demasiados intentos. Intenta más tarde";
      default:
        return "Error al iniciar sesión con Google";
    }
  }
}

//crear una instancia única del servicio
const googleAuthService = new GoogleAuthService();

export default googleAuthService;