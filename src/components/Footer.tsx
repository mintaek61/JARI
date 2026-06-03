export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 shrink-0 pt-6">
      <p className="text-center text-xs text-muted-foreground">
        © {year} mintaek.dev. All rights reserved.
      </p>
    </footer>
  );
}
