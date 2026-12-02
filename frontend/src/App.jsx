import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CatalogoPage } from './pages/CatalogoPage';
import { DetailsPage } from './pages/DetailsPage';
import './App.css';

export function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <h1 className="app-title">Tienda Vazquez</h1>
        <nav className="app-nav">
          <Link to="/" className="app-nav-link">
            Catálogo
          </Link>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<CatalogoPage />} />
          <Route path="/producto/:id" element={<DetailsPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;