import { ThemeToggle } from "./ThemeToggle";

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1>Frozen Realm</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">Gallery</a>
          <a href="#">Legends</a>
          <a href="#">About</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
};
