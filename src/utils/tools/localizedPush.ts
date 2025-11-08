import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime"

export function localizedPush(router: AppRouterInstance, locale: string, path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  router.push(`/${locale}${normalized}`)
}
