import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Zap, ShoppingBag, BadgeCheck, ExternalLink, RefreshCw, Unlink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import Avatar from '../components/Avatar';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { useToast } from '../hooks/use-toast';

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const DashboardPage = () => {
  const { user, syncXProfile, unlinkXProfile } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [xInput, setXInput] = useState(user?.xHandle || '');
  const [nameInput, setNameInput] = useState(user?.name || '');

  if (!user) return <Navigate to="/" replace />;

  const cleanPreviewHandle = xInput.trim().replace(/^@/, '');

  const handleSyncSubmit = (e) => {
    e.preventDefault();
    if (!cleanPreviewHandle) return;
    syncXProfile(cleanPreviewHandle, nameInput);
    toast({
      title: 'Perfil de X sincronizado',
      description: `Tu avatar y cuenta @${cleanPreviewHandle} están vinculados.`,
    });
  };

  const handleUnlink = () => {
    unlinkXProfile();
    setXInput('');
    toast({
      title: 'Perfil de X desvinculado',
    });
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            {user.xHandle ? (
              <Avatar handle={user.xHandle} name={user.name} size={64} />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white text-xl font-black">
                {user.name.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div>
              <div className="text-sm text-slate-400">{t('dash.welcome')},</div>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl md:text-4xl font-black text-white">{user.name}</h1>
                {user.xHandle && <BadgeCheck className="w-6 h-6 text-sky-400 shrink-0" />}
              </div>
              {user.xHandle && (
                <a
                  href={`https://x.com/${user.xHandle}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-sky-300 hover:text-sky-200 mt-1 font-medium"
                >
                  <XIcon className="w-3.5 h-3.5" /> @{user.xHandle} <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {/* X Profile Sync Card */}
          <div className="p-6 rounded-2xl border border-sky-400/30 bg-gradient-to-b from-sky-500/[0.06] to-white/[0.02]">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <XIcon className="w-4 h-4 text-sky-400" />
                Sincronización con X
              </h3>
              {user.xHandle && (
                <span className="text-xs font-semibold text-emerald-300">Conectado</span>
              )}
            </div>

            <form onSubmit={handleSyncSubmit} className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-[#0A1120]">
                {cleanPreviewHandle ? (
                  <Avatar handle={cleanPreviewHandle} name={nameInput || user.name} size={48} />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 shrink-0">
                    <XIcon className="w-5 h-5" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-white truncate">
                    {nameInput || user.name}
                  </div>
                  <div className="text-xs text-slate-400 truncate">
                    {cleanPreviewHandle ? `@${cleanPreviewHandle}` : 'Sin vincular'}
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="dash-x-handle" className="text-xs text-slate-400">
                  Handle de X (Twitter)
                </Label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
                    @
                  </span>
                  <Input
                    id="dash-x-handle"
                    value={xInput.replace(/^@/, '')}
                    onChange={(e) => setXInput(e.target.value.replace(/^@/, ''))}
                    placeholder="LowgFN"
                    className="pl-8 bg-[#0A1120] border-white/10 text-white focus:border-sky-400"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="dash-x-name" className="text-xs text-slate-400">
                  Nombre en perfil
                </Label>
                <Input
                  id="dash-x-name"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Tu nombre o nick"
                  className="mt-1 bg-[#0A1120] border-white/10 text-white focus:border-sky-400"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Button
                  type="submit"
                  disabled={!cleanPreviewHandle}
                  className="flex-1 bg-sky-500 hover:bg-sky-400 text-white font-semibold h-10 gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  {user.xHandle ? 'Actualizar X' : 'Sincronizar X'}
                </Button>
                {user.xHandle && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleUnlink}
                    className="border-white/10 bg-white/5 hover:bg-red-500/15 hover:text-red-300 text-slate-300 h-10 px-3"
                    title="Desvincular X"
                  >
                    <Unlink className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </form>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h3 className="text-lg font-bold text-white">{t('dash.quickactions')}</h3>
            <div className="mt-4 flex flex-col gap-2">
              <Button
                onClick={() => navigate('/#purchase')}
                className="justify-start bg-white/5 hover:bg-sky-500/20 border border-white/10 text-white h-11 gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-sky-300" /> {t('dash.bookservice')}
              </Button>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h3 className="text-lg font-bold text-white">{t('dash.history')}</h3>
            <div className="mt-4 h-40 flex flex-col items-center justify-center text-slate-500">
              <Zap className="w-8 h-8 mb-2" />
              <p className="text-sm">{t('dash.empty')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
