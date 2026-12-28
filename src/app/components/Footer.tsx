export default function Footer() {
  return (
    <footer className="wrap flex flex-col gap-2 pb-28 pt-10 text-sm text-mute sm:flex-row sm:justify-between sm:pb-10">
      <p>© {new Date().getFullYear()} Raniel Christian B. Roque. All rights reserved.</p>
      <p>Portrait by Archi Photo</p>
    </footer>
  );
}
