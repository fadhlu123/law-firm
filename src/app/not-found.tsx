import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-white dark:bg-navy-950">
      <Container className="text-center">
        <p className="font-serif-luxury text-7xl font-semibold text-navy-950 dark:text-white">404</p>
        <h1 className="mt-4 font-serif-luxury text-2xl font-semibold text-navy-950 dark:text-white">
          Page Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-navy-700/70 dark:text-white/60">
          The page you are looking for may have been moved or no longer exists.
        </p>
        <Button href="/" className="mt-8">
          Return to Homepage
        </Button>
      </Container>
    </section>
  );
}
