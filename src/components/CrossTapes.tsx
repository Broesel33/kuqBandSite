/**
 * Zwei gekreuzte Bänder, „kreiz und quer“.
 * Reine Zierde: Anlässe und Songs stehen an anderer Stelle als Text,
 * deshalb ist alles für Screenreader ausgeblendet.
 */
const ANLAESSE = ['Hochzeiten', 'Firmenfeiern', 'Bälle', 'Partys', 'Events'];
const SONGS = [
  'Da Hofer',
  'Sweet Home Alabama',
  'I Am From Austria',
  'Wonderwall',
  'Cordula Grün',
  'Country Roads',
  'Live Is Life',
];

function Tape({ words, className }: { words: string[]; className: string }) {
  return (
    <p className={`cross-tape ${className}`}>
      {[...words, ...words, ...words].map((word, i) => (
        <span key={i}>
          {word}
          <span className="cross-tape-amp">&amp;</span>
        </span>
      ))}
    </p>
  );
}

export default function CrossTapes() {
  return (
    <div className="cross-tapes" aria-hidden="true">
      <Tape words={SONGS} className="cross-tape--songs" />
      <Tape words={ANLAESSE} className="cross-tape--anlaesse" />
    </div>
  );
}
