import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import LanguageSwitcher from './LanguageSwitcher';
import LoginModal from './LoginModal';
import Avatar from './Avatar';
import { useLang } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { brand } from '../data/brand';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Navbar = () => {
  const { t } = useLang();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/#about', label: t('nav.about') },
    { to: '/#reviews', label: 'Reviews' },
    { to: '/#purchase', label: t('nav.services') },
    { to: '/#faq', label: 'FAQ' },
  ];

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(true);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled ? 'bg-[#050810]/85 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-28 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src={brand.logoUrl}
              alt={brand.name}
              className="h-20 md:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_26px_rgba(56,189,248,0.75)]"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === l.to && !location.hash ? 'text-sky-300' : 'text-slate-300 hover:text-white'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full border border-white/10 hover:border-sky-400/40 hover:bg-white/5 transition">
                    {user.xHandle ? (
                      <Avatar handle={user.xHandle} name={user.name} size={30} />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                        {user.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div className="text-left">
                      <div className="text-sm text-white font-semibold leading-tight flex items-center gap-1.5">
                        <span>{user.name}</span>
                        {user.xHandle && <XIcon className="w-3 h-3 text-sky-400" />}
                      </div>
                      {user.xHandle && (
                        <div className="text-[11px] text-slate-400 leading-none">@{user.xHandle}</div>
                      )}
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-[#0B1120] border-white/10 text-slate-100 w-56">
                  {user.xHandle && (
                    <>
                      <div className="px-2.5 py-2 text-xs text-slate-400 flex items-center justify-between">
                        <span>Sincronizado con X</span>
                        <span className="text-sky-300 font-semibold">@{user.xHandle}</span>
                      </div>
                      <DropdownMenuSeparator className="bg-white/5" />
                    </>
                  )}
                  <DropdownMenuItem
                    onClick={() => navigate('/dashboard')}
                    className="cursor-pointer focus:bg-sky-500/10 focus:text-sky-300"
                  >
                    {t('nav.dashboard')}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/5" />
                  <DropdownMenuItem
                    onClick={logout}
                    className="cursor-pointer focus:bg-red-500/10 focus:text-red-300"
                  >
                    {t('nav.logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <button
                  onClick={() => openAuth('login')}
                  className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2"
                >
                  {t('nav.login')}
                </button>
                <Button
                  onClick={() => openAuth('signup')}
                  className="bg-sky-500 hover:bg-sky-400 text-white shadow-[0_0_20px_rgba(14,165,233,0.35)] font-semibold"
                >
                  {t('nav.signup')}
                </Button>
              </>
            )}
          </div>

          <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen((v) => !v)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-[#050810]/95 backdrop-blur-xl border-t border-white/5">
            <div className="px-5 py-4 flex flex-col gap-2">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-slate-200 hover:text-sky-300 font-medium"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-2 pt-3 border-t border-white/5 flex items-center justify-between">
                <LanguageSwitcher />
                {user ? (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        navigate('/dashboard');
                        setMobileOpen(false);
                      }}
                      className="border-white/10 text-slate-200"
                    >
                      {t('nav.dashboard')}
                    </Button>
                    <Button size="sm" onClick={logout} className="bg-slate-800 text-white">
                      {t('nav.logout')}
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openAuth('login')}
                      className="border-white/10 text-slate-200"
                    >
                      {t('nav.login')}
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => openAuth('signup')}
                      className="bg-sky-500 hover:bg-sky-400 text-white"
                    >
                      {t('nav.signup')}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
      <LoginModal open={authOpen} onOpenChange={setAuthOpen} mode={authMode} setMode={setAuthMode} />
    </>
  );
};

export default Navbar;
