import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Star, Plus, BadgeCheck, ExternalLink } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/use-toast';
import Avatar from './Avatar';
import { proTestimonials } from '../data/testimonials';

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const STORAGE_KEY = 'dh_user_reviews_v1';

const Stars = ({ value = 5, size = 4, interactive = false, onChange }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((n) => (
      <button
        key={n}
        type={interactive ? 'button' : undefined}
        onClick={interactive ? () => onChange && onChange(n) : undefined}
        className={`${interactive ? 'cursor-pointer' : 'cursor-default'} ${n <= value ? 'text-sky-400' : 'text-slate-600'}`}
        aria-label={`${n} stars`}
      >
        <Star className={`w-${size} h-${size}`} fill={n <= value ? 'currentColor' : 'none'} strokeWidth={1.5} />
      </button>
    ))}
  </div>
);

// Tweet-style card
const TestimonialCard = ({ t: tm, onClick }) => {
  const isShort = (tm.message || '').replace(/\s/g, '').length <= 5;
  return (
    <a
      href={tm.tweetUrl || `https://x.com/${tm.handle}`}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      className="group relative flex flex-col p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-sky-400/40 hover:bg-white/[0.05] transition"
    >
      <div className="flex items-start gap-3">
        <Avatar handle={tm.handle} name={tm.name} size={44} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-white font-bold text-sm truncate">{tm.name}</span>
            {tm.verified && <BadgeCheck className="w-4 h-4 text-sky-400 shrink-0" />}
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <XIcon className="w-3 h-3" /> @{tm.handle}
          </span>
        </div>
        <XIcon className="w-4 h-4 text-slate-500 group-hover:text-sky-300 transition shrink-0" />
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Replying to <span className="text-sky-300">@LowgFN</span>
      </p>

      <p className={`text-white leading-snug mt-2 whitespace-pre-line font-semibold ${isShort ? 'text-3xl tracking-wide' : 'text-base'}`}>
        {tm.message}
      </p>

      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
        {tm.role && (
          <span className="font-bold tracking-wider uppercase text-sky-300">
            {tm.role}
          </span>
        )}
        <span className="inline-flex items-center gap-1 text-slate-500 group-hover:text-sky-300 transition ml-auto">
          View on X <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </a>
  );
};

const UserReviewCard = ({ r }) => (
  <div className="relative p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-sky-400/30 transition">
    <div className="flex items-start gap-3">
      <Avatar handle={r.twitter} name={r.name} size={44} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-white font-bold text-sm truncate">{r.name}</span>
        </div>
        <a
          href={`https://x.com/${r.twitter}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-sky-300"
        >
          <XIcon className="w-3 h-3" /> @{r.twitter}
        </a>
      </div>
    </div>
    <div className="mt-3">
      <Stars value={r.rating} />
    </div>
    <p className="text-slate-200 text-sm leading-relaxed mt-3">“{r.message}”</p>
    {r.role && (
      <p className="mt-3 pt-3 border-t border-white/5 text-[10px] font-bold uppercase tracking-wider text-sky-300">{r.role}</p>
    )}
  </div>
);

const ReviewsSection = () => {
  const { t } = useLang();
  const { user } = useAuth();
  const { toast } = useToast();
  const [userReviews, setUserReviews] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', twitter: '', role: '', rating: 5, message: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (open && user) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.name || '',
        twitter: prev.twitter || user.xHandle || '',
      }));
    }
  }, [open, user]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setUserReviews(parsed);
      }
    } catch { /* ignore */ }
  }, []);

  const submit = (e) => {
    e.preventDefault();
    setError('');
    const handle = form.twitter.trim().replace(/^@/, '');
    if (!handle) { setError(t('reviews.required')); return; }
    if (!form.message.trim() || !form.name.trim()) { setError('Complete all fields'); return; }
    const newReview = {
      id: 'u-' + Date.now(),
      name: form.name.trim(),
      twitter: handle,
      role: form.role.trim() || 'Community',
      rating: form.rating,
      message: form.message.trim(),
    };
    const next = [newReview, ...userReviews];
    setUserReviews(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setForm({ name: '', twitter: '', role: '', rating: 5, message: '' });
    setOpen(false);
    toast({ title: t('reviews.thanks'), description: `@${handle}` });
  };

  return (
    <section id="reviews" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-sm font-bold text-sky-400 uppercase tracking-widest mb-2">VOUCHES</p>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">{t('reviews.title')}</h2>
            <p className="mt-2 text-slate-400 max-w-2xl">{t('reviews.subtitle')}</p>
          </div>
          <Button onClick={() => setOpen(true)} className="bg-sky-500 hover:bg-sky-400 text-white h-11 font-semibold gap-2 shrink-0">
            <Plus className="w-4 h-4" /> {t('reviews.addReview')}
          </Button>
        </div>

        {/* Pro tweet-style testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {proTestimonials.map((tm) => (
            <TestimonialCard key={tm.handle} t={tm} />
          ))}
        </div>

        {/* User submitted reviews */}
        {userReviews.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Community reviews</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {userReviews.map((r) => (
                <UserReviewCard key={r.id} r={r} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add review dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-[#0B1120] border-white/10 text-slate-100 max-w-md p-0 overflow-hidden">
          <DialogTitle className="sr-only">{t('reviews.formTitle')}</DialogTitle>
          <div className="relative p-7">
            <div className="absolute inset-x-0 -top-24 h-40 bg-gradient-to-b from-sky-500/20 to-transparent blur-2xl pointer-events-none" />
            <div className="relative">
              <h3 className="text-xl font-bold text-white">{t('reviews.formTitle')}</h3>
              <p className="text-sm text-slate-400 mt-1 mb-5">{t('reviews.formSubtitle')}</p>

              <form onSubmit={submit} className="space-y-3">
                <div>
                  <Label htmlFor="r-name" className="text-xs text-slate-400">{t('reviews.name')}</Label>
                  <Input id="r-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-[#0F1626] border-white/10 text-white mt-1 focus:border-sky-400" />
                </div>
                <div>
                  <Label htmlFor="r-twitter" className="text-xs text-slate-400 flex items-center gap-1.5">
                    <XIcon className="w-3 h-3" /> {t('reviews.twitter')}
                  </Label>
                  <div className="relative mt-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">@</span>
                    <Input
                      id="r-twitter"
                      required
                      value={form.twitter.replace(/^@/, '')}
                      onChange={(e) => setForm({ ...form, twitter: e.target.value.replace(/^@/, '') })}
                      placeholder="yourhandle"
                      className="bg-[#0F1626] border-white/10 text-white pl-8 focus:border-sky-400"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="r-role" className="text-xs text-slate-400">{t('reviews.role')}</Label>
                  <Input id="r-role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="Pro Player, Coach, Content Creator..." className="bg-[#0F1626] border-white/10 text-white mt-1 focus:border-sky-400" />
                </div>
                <div>
                  <Label className="text-xs text-slate-400">{t('reviews.rating')}</Label>
                  <div className="mt-1.5">
                    <Stars value={form.rating} size={6} interactive onChange={(n) => setForm({ ...form, rating: n })} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="r-msg" className="text-xs text-slate-400">{t('reviews.message')}</Label>
                  <Textarea id="r-msg" required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="bg-[#0F1626] border-white/10 text-white mt-1 focus:border-sky-400 resize-none" />
                </div>

                {error && <p className="text-xs text-red-400 font-medium">{error}</p>}

                <div className="flex gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1 border-white/10 bg-white/5 text-white hover:bg-white/10">
                    {t('reviews.cancel')}
                  </Button>
                  <Button type="submit" className="flex-1 bg-sky-500 hover:bg-sky-400 text-white font-semibold">
                    {t('reviews.submit')}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ReviewsSection;
