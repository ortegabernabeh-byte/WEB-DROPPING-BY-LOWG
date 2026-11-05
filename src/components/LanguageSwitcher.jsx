import React from 'react';
import { Globe, Check } from 'lucide-react';
import { languages } from '../data/translations';
import { useLang } from '../context/LanguageContext';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from './ui/dropdown-menu';

const LanguageSwitcher = () => {
  const { lang, setLang } = useLang();
  const current = languages.find((l) => l.code === lang) || languages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm text-slate-300 hover:text-white hover:bg-white/5 border border-white/10 transition">
          <Globe className="w-3.5 h-3.5" />
          <span className="font-medium">{current.code.toUpperCase()}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-[#0B1120] border-white/10 text-slate-100 min-w-[170px]">
        {languages.map((l) => (
          <DropdownMenuItem
            key={l.code}
            onClick={() => setLang(l.code)}
            className="cursor-pointer focus:bg-sky-500/10 focus:text-sky-300 flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <span className="text-lg leading-none">{l.flag}</span>
              <span>{l.name}</span>
            </span>
            {lang === l.code && <Check className="w-4 h-4 text-sky-400" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
