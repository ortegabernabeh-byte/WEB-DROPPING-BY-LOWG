import React, { createContext, useContext, useState, useEffect } from 'react';
import { getPfp } from '../data/brand';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('dh_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        /* ignore */
      }
    }
  }, []);

  const persistUser = (nextUser) => {
    setUser(nextUser);
    if (nextUser) {
      localStorage.setItem('dh_user', JSON.stringify(nextUser));
    } else {
      localStorage.removeItem('dh_user');
    }
    return nextUser;
  };

  const loginEmail = (email, password) => {
    const name = email.split('@')[0] || 'player';
    const newUser = {
      id: 'u_' + Date.now(),
      name,
      email,
      provider: 'email',
      tokens: 5,
      plan: 'Free Trial',
    };
    return persistUser(newUser);
  };

  const signupEmail = (username, email, password) => {
    const newUser = {
      id: 'u_' + Date.now(),
      name: username,
      email,
      provider: 'email',
      tokens: 5,
      plan: 'Free Trial',
    };
    return persistUser(newUser);
  };

  const loginDiscord = () => {
    const handle = 'proplayer' + Math.floor(Math.random() * 9999);
    const newUser = {
      id: 'd_' + Date.now(),
      name: handle,
      email: `${handle}@discord.mock`,
      provider: 'discord',
      tokens: 5,
      plan: 'Free Trial',
    };
    return persistUser(newUser);
  };

  const loginWithX = (rawHandle, customName = '') => {
    const cleanHandle = (rawHandle || '').trim().replace(/^@/, '');
    if (!cleanHandle) return null;
    const displayName = (customName || '').trim() || cleanHandle;
    const newUser = {
      id: user?.id || 'x_' + Date.now(),
      name: displayName,
      email: user?.email || `${cleanHandle}@x.sync`,
      provider: user?.provider ? `${user.provider}+x` : 'x',
      xHandle: cleanHandle,
      xAvatar: getPfp(cleanHandle),
      xSyncedAt: new Date().toISOString(),
      tokens: user?.tokens ?? 5,
      plan: user?.plan ?? 'Free Trial',
    };
    return persistUser(newUser);
  };

  const syncXProfile = (rawHandle, customName = '') => {
    const cleanHandle = (rawHandle || '').trim().replace(/^@/, '');
    if (!cleanHandle) return null;
    const updatedUser = {
      ...(user || {
        id: 'x_' + Date.now(),
        provider: 'x',
        tokens: 5,
        plan: 'Free Trial',
      }),
      name: (customName || '').trim() || user?.name || cleanHandle,
      xHandle: cleanHandle,
      xAvatar: getPfp(cleanHandle),
      xSyncedAt: new Date().toISOString(),
    };
    return persistUser(updatedUser);
  };

  const unlinkXProfile = () => {
    if (!user) return null;
    const next = { ...user };
    delete next.xHandle;
    delete next.xAvatar;
    delete next.xSyncedAt;
    return persistUser(next);
  };

  const logout = () => {
    persistUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loginEmail,
        signupEmail,
        loginDiscord,
        loginWithX,
        syncXProfile,
        unlinkXProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
