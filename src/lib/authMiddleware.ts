// src/middleware/auth.ts
import { createMiddleware } from '@tanstack/react-start'
import { auth } from '#/lib/auth'
import { redirect } from '@tanstack/react-router'

// option 1 — whitelist public routes inside the middleware
export const authMiddleware = createMiddleware().server(
  async ({ next, request }) => {
    const url = new URL(request.url)
    const publicRoutes = [
      '/',
      '/login',
      '/sign-up',
      '/forgot-password',
      '/reset-password',
      '/verify-email',
    ]
    const isPublic =
      publicRoutes.includes(url.pathname) ||
      url.pathname.startsWith('/api/auth')

    const session = await auth.api.getSession({
      headers: request.headers,
    })

    // already logged in + hitting auth pages → send to dashboard
    if (
      session &&
      (url.pathname === '/login' ||
        url.pathname === '/sign-up' ||
        url.pathname === '/forgot-password' ||
        url.pathname === '/reset-password' ||
        url.pathname === '/verify-email')
    ) {
      throw redirect({ to: '/dashboard' })
    }

    // not logged in + hitting protected route → send to login
    if (!session && !isPublic) {
      throw redirect({ to: '/login' })
    }

    // pass session down if it exists
    return next()
  },
)
