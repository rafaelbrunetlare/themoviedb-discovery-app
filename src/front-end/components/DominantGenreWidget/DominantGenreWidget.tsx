import './DominantGenreWidget.css';

/**
 * Supply the already aggregated dominant genre and its movie count. This
 * widget does not recount movie-genre associations.
 */
export type DominantGenreWidgetProps =
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'unavailable' }
  | { status: 'error' }
  | { status: 'success'; genreName: string; movieCount: number };

export default function DominantGenreWidget(props: DominantGenreWidgetProps) {
  return (
    <section
      className="dominant-genre-widget"
      aria-labelledby="dominant-genre-widget-title"
      aria-busy={props.status === 'loading'}
    >
      <p className="dominant-genre-widget__eyebrow">Tendance du catalogue</p>
      <h2 id="dominant-genre-widget-title">Genre dominant</h2>

      {props.status === 'loading' && (
        <p className="dominant-genre-widget__message" role="status">
          Chargement du genre dominant…
        </p>
      )}

      {props.status === 'empty' && (
        <p className="dominant-genre-widget__message" role="status">
          Aucun genre connu.
        </p>
      )}

      {props.status === 'unavailable' && (
        <p className="dominant-genre-widget__message" role="status">
          Les données de ce widget ne sont pas encore connectées.
        </p>
      )}

      {props.status === 'error' && (
        <p className="dominant-genre-widget__message" role="alert">
          Le genre dominant est indisponible.
        </p>
      )}

      {props.status === 'success' && (
        <div className="dominant-genre-widget__result">
          <p className="dominant-genre-widget__name">{props.genreName}</p>
          <p className="dominant-genre-widget__count">
            <span>
              {new Intl.NumberFormat('fr-FR').format(props.movieCount)}
            </span>{' '}
            <span>films</span>
          </p>
        </div>
      )}
    </section>
  );
}
