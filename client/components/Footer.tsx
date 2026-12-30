export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-10 text-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} ValeERP. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
