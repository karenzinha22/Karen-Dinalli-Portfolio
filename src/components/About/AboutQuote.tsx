import { EditorialStatement } from '../EditorialStatement/EditorialStatement';

export function AboutQuote() {
  return (
    <EditorialStatement>
      <span className="about-editorial__line">
        Somewhere between a museum, a mountain trail and a good coffee,
      </span>{' '}
      <span className="about-editorial__line">
        I usually find{' '}
        <span className="editorial-statement__accent">
          something worth remembering.
        </span>
      </span>
    </EditorialStatement>
  );
}
