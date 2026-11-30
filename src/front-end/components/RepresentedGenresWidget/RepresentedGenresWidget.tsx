import './RepresentedGenresWidget.css';

/**
 * Supply the precomputed number of distinct catalog genres. A null count means
 * the value is unknown; zero is a valid known count.
 */
export type RepresentedGenresWidgetProps =
  | { status: 'loading' }
  | { status: 'unavailable' }
  | { status: 'error' }
  | { status: 'success'; genreCount: number | null };

export default function RepresentedGenresWidget(
  props: RepresentedGenresWidgetProps,
) {
  return (
    <section
      className="represented-genres-widget"
      aria-labelledby="represented-genres-widget-title"
      aria-busy={props.status === 'loading'}
    >
      <p className="represented-genres-widget__eyebrow">
        Diversité du catalogue
      </p>
      <h2 id="represented-genres-widget-title">Genres représentés</h2>

      {props.status === 'loading' && (
        <p className="represented-genres-widget__message" role="status">
          Chargement des genres…
        </p>
      )}

      {props.status === 'unavailable' && (
        <p className="represented-genres-widget__message" role="status">
          Les données de ce widget ne sont pas encore connectées.
        </p>
      )}

      {props.status === 'error' && (
        <p className="represented-genres-widget__message" role="alert">
          Le nombre de genres est indisponible.
        </p>
      )}

      {props.status === 'success' && (
        <p className="represented-genres-widget__value">
          {props.genreCount === null ? (
            <span className="represented-genres-widget__unknown">
              Donnée inconnue
            </span>
          ) : (
            <>
              <span>
                {new Intl.NumberFormat('fr-FR').format(props.genreCount)}
              </span>{' '}
              <span className="represented-genres-widget__unit">genres</span>
            </>
          )}
        </p>
      )}
    </section>
  );
}
