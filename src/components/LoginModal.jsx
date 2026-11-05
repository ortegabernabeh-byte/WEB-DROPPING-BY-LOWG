import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../hooks/use-toast';
import { brand } from '../data/brand';
import Avatar from './Avatar';

const DiscordIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.201 13.201 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.061.061 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.086-2.157-2.419 0-1.333.956-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.419-2.157 2.419z" />
  </svg>
);

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LoginModal = ({ open, onOpenChange, mode = 'login' }) => {
  const { t } = useLang();
  const { loginDiscord, loginWithX } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [xLoading, setXLoading] = useState(false);
  const [xHandleInput, setXHandleInput] = useState('');
  const [xNameInput, setXNameInput] = useState('');
  const isLogin = mode === 'login';

  const cleanPreviewHandle = xHandleInput.trim().replace(/^@/, '');

  const handleDiscord = () => {
    setLoading(true);
    setTimeout(() => {
      const u = loginDiscord();
      if (cleanPreviewHandle) {
        loginWithX(cleanPreviewHandle, xNameInput || u?.name);
      }
      setLoading(false);
      onOpenChange(false);
      toast({
        title: 'Discord conectado',
        description: cleanPreviewHandle ? `Sincronizado con @${cleanPreviewHandle}` : 'Sesión iniciada correctamente',
      });
      navigate('/dashboard');
    }, 600);
  };

  const handleXSyncLogin = (e) => {
    e.preventDefault();
    if (!cleanPreviewHandle) return;
    setXLoading(true);
    setTimeout(() => {
      loginWithX(cleanPreviewHandle, xNameInput);
      setXLoading(false);
      onOpenChange(false);
      toast({
        title: 'Perfil de X sincronizado',
        description: `Conectado como @${cleanPreviewHandle}`,
      });
      navigate('/dashboard');
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-transparent border-0 text-slate-100 max-w-md p-0 overflow-visible shadow-none">
        <DialogTitle className="sr-only">{isLogin ? t('auth.welcome') : t('auth.signupTitle')}</DialogTitle>

        {/* Card */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0A1120]">
          {/* Animated header */}
          <div className="relative h-44 overflow-hidden">
            {/* Grid backdrop */}
            <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(56,189,248,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.25)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_100%_at_50%_50%,black,transparent)]" />
            {/* Aurora blobs */}
            <div className="absolute -top-10 left-1/4 w-40 h-40 rounded-full bg-sky-500/40 blur-3xl animate-pulse" />
            <div
              className="absolute -bottom-10 right-1/4 w-40 h-40 rounded-full bg-[#5865F2]/40 blur-3xl animate-pulse"
              style={{ animationDelay: '1s' }}
            />
            {/* Scanline */}
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent" />

            {/* Floating enlarged logo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <img
                  src={brand.logoUrl}
                  alt="Lowg"
                  className="h-20 md:h-24 w-auto object-contain relative z-10 drop-shadow-[0_0_25px_rgba(56,189,248,0.75)]"
                />
                {/* Orbit */}
                <div className="absolute inset-0 -m-8 rounded-full border border-sky-400/20 animate-[spin_18s_linear_infinite]">
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
                </div>
                <div className="absolute inset-0 -m-14 rounded-full border border-[#5865F2]/20 animate-[spin_28s_linear_infinite_reverse]">
                  <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#5865F2] shadow-[0_0_8px_rgba(88,101,242,0.8)]" />
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="relative px-7 pt-2 pb-7 -mt-2">
            <div className="flex items-center justify-center gap-1.5 mb-2">
              <Sparkles className="w-3 h-3 text-sky-400" />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-sky-300">
                Discord & X Sync
              </span>
              <Sparkles className="w-3 h-3 text-sky-400" />
            </div>

            <h2 className="text-center text-2xl font-black text-white tracking-tight">
              {isLogin ? t('auth.welcome') : t('auth.signupTitle')}
            </h2>
            <p className="text-center text-sm text-slate-400 mt-1 leading-relaxed">
              {isLogin ? t('auth.subtitle') : t('auth.signupSubtitle')}
            </p>

            {/* Discord button - glassy interactive */}
            <div className="relative mt-5 group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#5865F2] via-sky-500 to-[#5865F2] opacity-50 blur-lg group-hover:opacity-90 transition" />
              <button
                type="button"
                onClick={handleDiscord}
                disabled={loading || xLoading}
                className="relative w-full h-13 py-3.5 rounded-2xl bg-[#5865F2] hover:bg-[#4752c4] disabled:opacity-70 text-white font-bold flex items-center justify-center gap-3 transition overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.35)_50%,transparent_80%)] bg-[length:200%_100%] animate-[shine_1.4s_ease-in-out_infinite]" />
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin relative" />
                ) : (
                  <>
                    <DiscordIcon className="w-6 h-6 relative" />
                    <span className="relative tracking-wide">{t('auth.discord')}</span>
                  </>
                )}
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 my-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                Sincronizar perfil con X
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* X Profile Sync Form */}
            <form onSubmit={handleXSyncLogin} className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-2xl border border-white/10 bg-white/[0.02]">
                {cleanPreviewHandle ? (
                  <Avatar handle={cleanPreviewHandle} name={xNameInput || cleanPreviewHandle} size={44} />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 shrink-0">
                    <XIcon className="w-5 h-5" />
                  </div>
                )}
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-bold">
                      @
                    </span>
                    <Input
                      value={xHandleInput.replace(/^@/, '')}
                      onChange={(e) => setXHandleInput(e.target.value.replace(/^@/, ''))}
                      placeholder="Tu handle de X (ej. LowgFN)"
                      className="h-9 pl-7 bg-[#0F1626] border-white/10 text-white text-xs focus:border-sky-400"
                    />
                  </div>
                  <Input
                    value={xNameInput}
                    onChange={(e) => setXNameInput(e.target.value)}
                    placeholder="Nombre visible (opcional)"
                    className="h-8 bg-[#0F1626] border-white/10 text-white text-xs focus:border-sky-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!cleanPreviewHandle || loading || xLoading}
                className="w-full h-11 rounded-xl bg-white hover:bg-slate-200 disabled:opacity-40 text-black font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                {xLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <XIcon className="w-4 h-4" />
                    <span>Sincronizar y entrar con X</span>
                    {cleanPreviewHandle && <CheckCircle2 className="w-4 h-4 text-sky-600" />}
                  </>
                )}
              </button>
            </form>

            {/* Trust rows */}
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="text-sm font-black text-sky-300">1-tap</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider">Instant</div>
              </div>
              <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="text-sm font-black text-sky-300">Avatar X</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider">Auto-Sync</div>
              </div>
              <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="text-sm font-black text-sky-300">✓</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider">Verified</div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoginModal;
