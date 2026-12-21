import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  /** Früher Verzögerung der Einblendung. Wird nicht mehr verwendet: Inhalte stehen sofort da. */
  delay?: number;
  className?: string;
}

/*
  Früher flog jeder Block beim Scrollen einzeln herein. Das wirkte wie eine
  Vorlage und verzögerte Inhalte. Die Komponente bleibt als schlichter
  Container, damit die Seiten unverändert weiter funktionieren.
*/
export default function ScrollReveal({ children, className = "" }: ScrollRevealProps) {
  return <div className={`reveal ${className}`.trim()}>{children}</div>;
}
