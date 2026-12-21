/**
 * Schräges goldenes Band im Seitenkopf.
 * Reine Dekoration, für Screenreader ausgeblendet.
 */
export default function PageDeko({ words }: { words: string[] }) {
  return (
    <div aria-hidden="true">
      <p className="page-tape">
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <span key={i}>
            {word}
            <span className="cross-tape-amp">&amp;</span>
          </span>
        ))}
      </p>
    </div>
  );
}
