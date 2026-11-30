import AverageDurationWidget from '../../components/AverageDurationWidget/AverageDurationWidget';
import AverageRatingWidget from '../../components/AverageRatingWidget/AverageRatingWidget';
import BestRatedGenreWidget from '../../components/BestRatedGenreWidget/BestRatedGenreWidget';
import BestRatedMovieWidget from '../../components/BestRatedMovieWidget/BestRatedMovieWidget';
import DominantGenreWidget from '../../components/DominantGenreWidget/DominantGenreWidget';
import MovieCountWidget from '../../components/MovieCountWidget/MovieCountWidget';
import MovieRoiWidget from '../../components/MovieRoiWidget/MovieRoiWidget';
import MostPopularMovieWidget from '../../components/MostPopularMovieWidget/MostPopularMovieWidget';
import RepresentedGenresWidget from '../../components/RepresentedGenresWidget/RepresentedGenresWidget';
import TopProductionCountryWidget from '../../components/TopProductionCountryWidget/TopProductionCountryWidget';
import './MoviesDashboardPage.css';

export default function MoviesDashboardPage() {
  return (
    <main className="app-shell movies-dashboard">
      <header className="movies-dashboard__header">
        <p className="movies-dashboard__eyebrow">TMDB Discovery</p>
        <h1>Tableau de bord des films</h1>
        <p>
          Retrouvez les indicateurs clés sur les films, leurs genres et leurs
          pays de production.
        </p>
      </header>

      <p className="movies-dashboard__notice" role="status">
        Les widgets sont intégrés. Leurs données agrégées ne sont pas encore
        connectées.
      </p>

      <section
        className="movies-dashboard__grid"
        aria-label="Indicateurs du catalogue de films"
      >
        <MovieCountWidget status="unavailable" />
        <AverageDurationWidget status="unavailable" />
        <AverageRatingWidget status="unavailable" />
        <TopProductionCountryWidget status="unavailable" />
        <BestRatedMovieWidget status="unavailable" />
        <MostPopularMovieWidget status="unavailable" />
        <MovieRoiWidget kind="most-profitable" status="unavailable" />
        <MovieRoiWidget kind="least-profitable" status="unavailable" />
        <RepresentedGenresWidget status="unavailable" />
        <DominantGenreWidget status="unavailable" />
        <BestRatedGenreWidget kind="simple" status="unavailable" />
        <BestRatedGenreWidget kind="weighted" status="unavailable" />
      </section>
    </main>
  );
}
