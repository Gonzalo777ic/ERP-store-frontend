import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";


export default function Login() {
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();
  const navigate = useNavigate();


  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);


  const handleLogin = () => {

    loginWithRedirect();
  };

  if (isLoading) {
    return (
      <main className="container mx-auto max-w-md px-4 py-10">
        <div className="flex justify-center items-center h-40">
          <p className="text-muted-foreground font-medium">Cargando la configuración de autenticación...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto max-w-md px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">Iniciar sesión</h1>
      <div className="space-y-4 rounded-md border bg-card p-6">
        <p className="text-center text-card-foreground/80">Utiliza tu cuenta para continuar.</p>
        <button
          onClick={handleLogin}
          type="button"
          className="w-full rounded-md bg-brand px-4 py-3 font-medium text-primary-foreground hover:bg-brand/90 transition duration-150 shadow-md"
        >
          Iniciar Sesión con Auth0
        </button>
        <p className="text-center text-sm text-muted-foreground">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="text-brand hover:underline">
            Regístrate
          </Link>
        </p>
      </div>
    </main>
  );
}
