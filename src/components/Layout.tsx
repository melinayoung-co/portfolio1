import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks } from '../data';

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream text-bark">
      <header className="sticky top-0 z-50 border-b border-bark/10 bg-cream/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="group" onClick={() => setMenuOpen(false)}>
            <span className="block font-serif text-2xl font-semibold leading-none text-forest sm:text-3xl">
              Young Hare Collective
            </span>
            <span className="mt-1 block text-xs uppercase tracking-[0.22em] text-bark/70">
              The Rabbit Garden at La Center Hillside
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition hover:text-rose ${
                    isActive ? 'text-rose' : 'text-bark/75'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link className="btn-primary" to="/contact">
              Book an Experience
            </Link>
          </div>

          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bark/15 text-forest transition hover:border-rose hover:text-rose lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-bark/10 bg-cream px-5 py-5 lg:hidden">
            <nav className="mx-auto grid max-w-7xl gap-3" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-3 text-base font-medium transition ${
                      isActive
                        ? 'bg-sage/20 text-forest'
                        : 'text-bark/80 hover:bg-sage/15 hover:text-forest'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link className="btn-primary mt-2 justify-center" to="/contact" onClick={() => setMenuOpen(false)}>
                Book an Experience
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="bg-forest text-cream">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
          <div>
            <p className="font-serif text-3xl font-semibold">Young Hare Collective</p>
            <p className="mt-3 max-w-md text-cream/78">
              The Rabbit Garden at La Center Hillside, a private rabbit garden and family photography experience in
              Southwest Washington.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Location</p>
            <p className="mt-3 text-cream/78">Southwest Washington</p>
            <p className="mt-1 text-cream/78">Private visits by appointment only.</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Book</p>
            <Link className="mt-3 inline-flex text-cream/78 transition hover:text-gold" to="/contact">
              Send a booking inquiry
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
