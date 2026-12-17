import { NextResponse } from 'next/server';

/**
 * API 路由共享守卫。
 *
 * 本版本按需求取消访问密码：所有接口不再做会话校验，直接放行。
 * 保留该函数与 jsonError 出口，以便各路由的调用代码无需改动。
 */
export function guardRequest(_req?: Request): NextResponse | null {
  return null;
}

export function jsonError(message: string, status: number): NextResponse {
  return NextResponse.json({ error: message }, { status });
}
