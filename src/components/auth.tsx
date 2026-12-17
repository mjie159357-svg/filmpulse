'use client';

import { createContext, useContext, type ReactNode } from 'react';

/**
 * 鉴权上下文（兼容出口）。
 *
 * 本版本按需求取消访问密码：不再有登录框与会话校验，
 * 上下文恒定返回「已验证、已就绪」。保留 useAuth / AuthProvider 出口，
 * 避免直播页、播放页、设置抽屉等既有调用方改动。
 */

interface AuthContextValue {
  checked: boolean;
  verified: boolean;
  /** 服务器是否需要先配置密码（本版本恒为 false） */
  setupRequired: boolean;
  /** /api/status 返回的应用版本（保留字段） */
  version: string | null;
  openLogin: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  checked: true,
  verified: true,
  setupRequired: false,
  version: null,
  openLogin: () => {},
  logout: async () => {},
});

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  return (
    <AuthContext.Provider
      value={{
        checked: true,
        verified: true,
        setupRequired: false,
        version: null,
        openLogin: () => {},
        logout: async () => {},
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
