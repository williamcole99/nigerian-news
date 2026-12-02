import Container from "@/components/ui/Container";
import Logo from "./Logo";
import s from "./Header.module.css";

export default function Header() {
  return (
    <header className={s.header}>
      <Container size="wide" className={s.inner}>
        <Logo />
      </Container>
    </header>
  );
}
