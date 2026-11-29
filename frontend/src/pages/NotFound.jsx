import { Link } from 'react-router-dom';
import Header from '../components/Header';

function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-7 py-16 relative overflow-hidden">
        {/* Halo violet en fond, comme sur l'accueil */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 rounded-full opacity-20" style={{
            background: 'radial-gradient(circle, rgba(124, 58, 237, 0.6) 0%, transparent 70%)'
          }}></div>
        </div>

        <div className="relative z-10 text-center max-w-md">
          <div
            className="text-7xl sm:text-8xl font-bold leading-none mb-2 bg-gradient-to-r from-violet-400 to-fuchsia-500 bg-clip-text text-transparent"
            style={{ fontFamily: '"Orbitron", sans-serif' }}
          >
            404
          </div>

          <div className="w-16 h-0.5 bg-fuchsia-500 mx-auto mb-5"></div>

          <h1
            className="text-xl sm:text-2xl font-bold mb-3"
            style={{ fontFamily: '"Orbitron", sans-serif' }}
          >
            Page introuvable
          </h1>

          <p className="text-sm text-[var(--text-muted)] mb-8 leading-relaxed">
            Cette page ne figure pas à notre catalogue. Elle a peut-être été
            déplacée, ou l'adresse comporte une erreur.
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
            <Link
              to="/"
              className="bg-gradient-to-br from-violet-600 to-violet-400 px-6 py-2.5 rounded-lg text-sm font-medium shadow-lg shadow-violet-500/30"
            >
              Retour à l'accueil
            </Link>
            <Link
              to="/search?q=populaire"
              className="bg-transparent text-violet-400 border border-violet-400/40 px-6 py-2.5 rounded-lg text-sm hover:bg-violet-500/10"
            >
              Explorer les œuvres
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--border-subtle)] py-6 px-4 sm:px-7 text-center text-xs text-[var(--text-dim)]">
        <div className="text-[var(--text-muted)] mb-2">What's Next? — Projet Bac Pro CIEL</div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <Link to="/a-propos" className="hover:text-violet-400">À propos</Link>
          <span>·</span>
          <Link to="/mentions-legales" className="hover:text-violet-400">Mentions légales</Link>
        </div>
      </footer>
    </div>
  );
}

export default NotFound;