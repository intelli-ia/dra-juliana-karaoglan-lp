export default function Footer() {
  return (
    <footer className="w-full bg-secondary border-t border-primary/10 py-5">
      <p className="text-center text-primary/30 font-body text-xs">
        © {new Date().getFullYear()} Dra. Juliana Karaoglan — Todos os direitos reservados.
      </p>
    </footer>
  );
}
