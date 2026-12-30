import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useCartStore } from "@/store/cart";
import { BookOpen, LogIn, LogOut, PackageSearch, ShoppingCart, User } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const totalItems = useCartStore((s) => s.totalItems());


  const { isAuthenticated: isAuthed, logout, user } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };


  const userName = user?.name || user?.nickname || 'Cliente';

  const firstName = userName.split(' ')[0];

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl" aria-label="ValeERP">
          <img
            src="/valeerp-mark.png"
            alt=""
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span>ValeERP</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/" className={({isActive})=> isActive?"text-brand font-semibold":"text-muted-foreground hover:text-foreground"}>Inicio</NavLink>
          <NavLink to="/products" className={({isActive})=> isActive?"text-brand font-semibold":"text-muted-foreground hover:text-foreground"}>Productos</NavLink>
          <NavLink to="/libro-de-reclamaciones" className={({isActive})=> isActive?"text-brand font-semibold":"text-muted-foreground hover:text-foreground"}>Reclamaciones</NavLink>
          {isAuthed && (
            <NavLink to="/orders" className={({isActive})=> isActive?"text-brand font-semibold":"text-muted-foreground hover:text-foreground"}>Mis pedidos</NavLink>
          )}
        </nav>
        <div className="flex items-center gap-2">
          {isAuthed && (

            <span className="flex items-center text-sm font-medium text-foreground/80 mr-2">
                <User className="h-4 w-4 mr-1 text-brand" />
                Hola, {firstName}
            </span>
          )}

          {!isAuthed ? (
            <Button variant="ghost" size="sm" onClick={()=>navigate('/login')} className="text-foreground/80"><LogIn className="mr-2"/>Entrar</Button>
          ) : (
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-foreground/80"><LogOut className="mr-2"/>Salir</Button>
          )}
          <Button asChild variant="default" size="sm" className="relative bg-brand hover:bg-brand/90">
            <Link to="/cart" aria-label="Carrito">
              <ShoppingCart />
              <span>Carrito</span>
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 rounded-full bg-destructive text-destructive-foreground text-[10px] px-1.5 py-0.5">{totalItems}</span>
              )}
            </Link>
          </Button>
        </div>
      </div>
      <div className="md:hidden border-t px-4 py-2 flex gap-4 text-sm">
        <Link to="/products" className="flex items-center gap-2 text-foreground/80"><PackageSearch className="h-4 w-4"/> Explorar</Link>
        <Link to="/libro-de-reclamaciones" className="flex items-center gap-2 text-foreground/80"><BookOpen className="h-4 w-4"/> Reclamaciones</Link>
      </div>
    </header>
  );
}
