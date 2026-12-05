import { createContext, useContext, useState, type ReactNode } from 'react';
import type { UserAccount } from '@/api';
import { cartStorageKey } from '@/utils/cart';
import { favoritesStorageKey } from '@/utils/favorites';
import { userProfileStorageKey } from '@/utils/userProfile';

const authSessionKey = 'verde_auth_session';
const legacyLoginKey = 'verde_logged_in';

interface AuthSessionData {
  user: UserAccount;
  rememberMe: boolean;
}

interface AuthContextValue {
  isAuthenticated: boolean;
  isAdmin: boolean;
  currentUser: UserAccount | null;
  storageType: 'local' | 'session' | null;
  login: (user?: UserAccount, rememberMe?: boolean) => void;
  updateCurrentUser: (user: UserAccount) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function parseSessionData(rawValue: string | null): AuthSessionData | null {
  if (!rawValue) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawValue) as AuthSessionData;
    if (parsed && parsed.user && typeof parsed.user.email === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function loadInitialSession(): {
  isAuthenticated: boolean;
  currentUser: UserAccount | null;
  storageType: 'local' | 'session' | null;
} {
  try {
    const localSession = parseSessionData(window.localStorage.getItem(authSessionKey));
    if (localSession) {
      return {
        isAuthenticated: true,
        currentUser: localSession.user,
        storageType: 'local',
      };
    }

    const tabSession = parseSessionData(window.sessionStorage.getItem(authSessionKey));
    if (tabSession) {
      return {
        isAuthenticated: true,
        currentUser: tabSession.user,
        storageType: 'session',
      };
    }

    if (window.localStorage.getItem(legacyLoginKey) === 'true') {
      return {
        isAuthenticated: true,
        currentUser: null,
        storageType: 'local',
      };
    }

    if (window.sessionStorage.getItem(legacyLoginKey) === 'true') {
      return {
        isAuthenticated: true,
        currentUser: null,
        storageType: 'session',
      };
    }

    return {
      isAuthenticated: false,
      currentUser: null,
      storageType: null,
    };
  } catch {
    return {
      isAuthenticated: false,
      currentUser: null,
      storageType: null,
    };
  }
}

export function AuthProvider(props: { children: ReactNode }) {
  const initialSession = loadInitialSession();

  const [isAuthenticated, setIsAuthenticated] = useState(initialSession.isAuthenticated);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(initialSession.currentUser);
  const [storageType, setStorageType] = useState<'local' | 'session' | null>(
    initialSession.storageType
  );

  function saveUserProfileToStorage(user: UserAccount) {
    try {
      const profileData = {
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        gender: user.gender,
        dateOfBirth: user.dateOfBirth,
        company: user.company,
        address: user.address,
      };
      window.localStorage.setItem(userProfileStorageKey, JSON.stringify(profileData));
    } catch {
      return;
    }
  }

  function login(user?: UserAccount, rememberMe?: boolean) {
    const shouldRemember = rememberMe !== false;

    window.localStorage.removeItem(authSessionKey);
    window.localStorage.removeItem(legacyLoginKey);
    window.sessionStorage.removeItem(authSessionKey);
    window.sessionStorage.removeItem(legacyLoginKey);

    if (user) {
      const sessionPayload: AuthSessionData = {
        user: user,
        rememberMe: shouldRemember,
      };

      if (shouldRemember) {
        window.localStorage.setItem(authSessionKey, JSON.stringify(sessionPayload));
        window.localStorage.setItem(legacyLoginKey, 'true');
        setStorageType('local');
      } else {
        window.sessionStorage.setItem(authSessionKey, JSON.stringify(sessionPayload));
        window.sessionStorage.setItem(legacyLoginKey, 'true');
        setStorageType('session');
      }

      saveUserProfileToStorage(user);
      setCurrentUser(user);
    } else {
      if (shouldRemember) {
        window.localStorage.setItem(legacyLoginKey, 'true');
        setStorageType('local');
      } else {
        window.sessionStorage.setItem(legacyLoginKey, 'true');
        setStorageType('session');
      }
    }

    setIsAuthenticated(true);
  }

  function updateCurrentUser(user: UserAccount) {
    setCurrentUser(user);
    saveUserProfileToStorage(user);

    const sessionPayload: AuthSessionData = {
      user: user,
      rememberMe: storageType === 'local',
    };

    if (storageType === 'session') {
      window.sessionStorage.setItem(authSessionKey, JSON.stringify(sessionPayload));
    } else {
      window.localStorage.setItem(authSessionKey, JSON.stringify(sessionPayload));
    }
  }

  function logout() {
    window.localStorage.removeItem(authSessionKey);
    window.localStorage.removeItem(legacyLoginKey);
    window.sessionStorage.removeItem(authSessionKey);
    window.sessionStorage.removeItem(legacyLoginKey);
    window.localStorage.removeItem(cartStorageKey);
    window.localStorage.removeItem(favoritesStorageKey);
    window.localStorage.removeItem(userProfileStorageKey);
    window.dispatchEvent(new Event('verde:clear-user-data'));
    setCurrentUser(null);
    setStorageType(null);
    setIsAuthenticated(false);
  }

  const isAdmin = Boolean(
    currentUser &&
      (currentUser.role === 'admin' || currentUser.email.toLowerCase() === 'admin@verde.vn')
  );

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: isAuthenticated,
        isAdmin: isAdmin,
        currentUser: currentUser,
        storageType: storageType,
        login: login,
        updateCurrentUser: updateCurrentUser,
        logout: logout,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth phải được sử dụng bên trong AuthProvider');
  }

  return context;
}
