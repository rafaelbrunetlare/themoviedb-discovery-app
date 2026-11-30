import './BestRatedGenreWidget.css';

/**
 * Supply a precomputed genre average. Simple and weighted averages must be
 * calculated upstream; this widget does not apply or infer either formula.
 */
export type BestRatedGenreWidgetProps =
  | {
      kind: 'simple' | 'weighted';
      status: 'loading' | 'empty' | 'unavailable' | 'error';
    }
  | {
      kind: 'simple' | 'weighted';
      status: 'success';
      genreName: string;
      averageRating: number;
    };

export default function BestRatedGenreWidget(props: BestRatedGenreWidgetProps) {
  const isWeighted = props.kind === 'weighted';
  const title = isWeighted ? 'Meilleure note pondérée' : 'Meilleure note';

  return (
    <section
      className="best-rated-genre-widget"
      aria-labelledby={`best-rated-genre-widget-title-${props.kind}`}
      aria-busy={props.status === 'loading'}
    >
      <p className="best-rated-genre-widget__eyebrow">Classement par genre</p>
      <h2 id={`best-rated-genre-widget-title-${props.kind}`}>{title}</h2>

      {props.status === 'loading' && (
        <p className="best-rated-genre-widget__message" role="status">
          Chargement de la meilleure note…
        </p>
      )}

      {props.status === 'empty' && (
        <p className="best-rated-genre-widget__message" role="status">
          Aucun genre avec des notes valides.
        </p>
      )}

      {props.status === 'unavailable' && (
        <p className="best-rated-genre-widget__message" role="status">
          Les données de ce widget ne sont pas encore connectées.
        </p>
      )}

      {props.status === 'error' && (
        <p className="best-rated-genre-widget__message" role="alert">
          La meilleure note par genre est indisponible.
        </p>
      )}

      {props.status === 'success' && (
        <div className="best-rated-genre-widget__result">
          <h3 className="best-rated-genre-widget__genre">{props.genreName}</h3>
          <p className="best-rated-genre-widget__rating">
            <span>
              {new Intl.NumberFormat('fr-FR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }).format(props.averageRating)}
            </span>{' '}
            <span>/ 10</span>
          </p>
          <p className="best-rated-genre-widget__method">
            {isWeighted ? 'Note pondérée' : 'Moyenne simple'}
          </p>
        </div>
      )}
    </section>
  );
}
