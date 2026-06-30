import { AuthCard } from '#/components/auth/auth-card'
import { ResetPasswordForm } from '#/components/auth/reset-password'
import { createFileRoute, redirect } from '@tanstack/react-router'
import { z } from 'zod'

export const Route = createFileRoute('/(auth routes)/reset-password')({
  validateSearch: z.object({
    token: z.string(),
  }),
  onError: () => {
    throw redirect({ to: '/forgot-password' }) // 👈 change to forgot-password not login
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { token } = Route.useSearch()

  return (
    <AuthCard>
      <ResetPasswordForm token={token} />
    </AuthCard>
  )
}
