import { useEffect, useState } from "react";
import Heading from "../components/Elements/Heading";
import FilmCard from "../components/Fragments/Card/FilmCard";
import { getUserFilms } from "../services/user-film";
import type { StoredFilm } from "../services/film";
import { useAuth } from "../contexts/AuthContext";
import SubscribeCard from "../components/Fragments/Card/SubscribeCard";
import ProfileForm from "../components/Fragments/Form/ProfileForm";
import { Link } from "react-router";

export default function ProfilePage() {
  const { isLoggedIn } = useAuth();
  const [userFilms, setUserFilms] = useState<StoredFilm[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getUserFilms()
      .then((data) => setUserFilms(data))
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  if (!isLoggedIn) return null;
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <main className="space-y-10 lg:space-y-20 mt-5 mb-10 lg:mt-10 lg:mb-20">
      <section className="profile container">
        <Heading
          level="h1"
          className="section-title mb-4 lg:mb-6"
        >
          Profil Saya
        </Heading>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="order-1 lg:order-2 lg:justify-items-end">
            <SubscribeCard />
          </div>
          <div className="order-2 lg:order-1">
            <ProfileForm />
          </div>
        </div>
      </section>
      <section className="my-collection container">
        <div className="flex justify-between items-baseline mb-4 lg:mb-6">
          <Heading
            level="h2"
            className="section-title"
          >
            Daftar Saya
          </Heading>
          <Link
            to="/my-collection"
            className=""
          >
            Lihat Semua
          </Link>
        </div>
        <div className="carousel-arrow-wrapper relative">
          <ul className="film-list grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4 lg:gap-6">
            {isLoggedIn && userFilms.map((film) => (
              <FilmCard
                key={film.id}
              >
                <FilmCard.Header
                  isNewEpisode={film.isNewEpisode}
                  isTop10={film.isTop10}
                />
                <FilmCard.Body
                  image={film.image}
                  title={film.title}
                />
              </FilmCard>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}