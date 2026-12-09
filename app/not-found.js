import ButtonLink from "../src/components/ButtonLink/ButtonLink.jsx";
import LogoMark from "../src/components/Logo/LogoMark.jsx";
import styles from "./not-found.module.css";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className={`container ${styles.page}`}>
      <LogoMark className={styles.mark} />
      <p className={styles.code}>404</p>
      <h1 className="h1">This page has moved or never existed.</h1>
      <p className="lead">Start again from the home page, or go straight to our solutions.</p>
      <div className={styles.actions}>
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/solutions" variant="ghost">
          Explore solutions
        </ButtonLink>
      </div>
    </section>
  );
}
