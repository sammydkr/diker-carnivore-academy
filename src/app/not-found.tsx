import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="text-[11px] tracking-[0.3em] uppercase text-gold">404</p>
      <h1 className="mt-4 font-serif text-4xl text-cream">This page is off the plate.</h1>
      <p className="mt-4 text-muted">The link is stale. Head back to the academy.</p>
      <div className="mt-8 flex justify-center">
        <Button href="/">Return home</Button>
      </div>
    </Container>
  );
}
