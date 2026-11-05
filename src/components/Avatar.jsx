import React, { useState, useEffect } from 'react';
import { pfpOverrides } from '../data/brand';

// Ordered list of image source builders — tried in sequence on error
const buildSources = (handle) => {
  const key = (handle || '').toLowerCase().replace(/^@/, '');
  const raw = (handle || '').replace(/^@/, '');
  const list = [];
  if (pfpOverrides[key]) list.push(pfpOverrides[key]);
  list.push(`https://unavatar.io/twitter/${raw}?fallback=false`);
  list.push(`https://unavatar.io/x/${raw}?fallback=false`);
  list.push(`https://unavatar.io/${raw}?fallback=false`);
  return list;
};

const Avatar = ({ handle, name = '', className = '', size = 44 }) => {
  const sources = React.useMemo(() => buildSources(handle), [handle]);
  const [idx, setIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  // reset when handle changes
  useEffect(() => { setIdx(0); setFailed(false); }, [handle]);

  const handleError = () => {
    if (idx < sources.length - 1) {
      setIdx(idx + 1);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    const initials = (name || handle || '?').slice(0, 2).toUpperCase();
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-blue-700 text-white font-bold text-xs ring-1 ring-white/10 shrink-0 ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={sources[idx]}
      alt={name || handle}
      loading="lazy"
      onError={handleError}
      style={{ width: size, height: size }}
      className={`rounded-full object-cover ring-1 ring-white/10 shrink-0 ${className}`}
    />
  );
};

export default Avatar;
