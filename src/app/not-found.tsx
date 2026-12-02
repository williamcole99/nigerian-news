import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import s from "./not-found.module.css";

export default function NotFound() {
  return (
    <Container className={s.nf}>
      <h1>Page not found</h1>
      <p>The page you were looking for has moved or does not exist.</p>
      <Button href="/">Back to the home page</Button>
    </Container>
  );
}
