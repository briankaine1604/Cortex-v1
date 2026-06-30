import { createFileRoute } from '@tanstack/react-router'
import { AuthCard } from '#/components/auth/auth-card'
import { ForgotPasswordForm } from '#/components/auth/forgot-password'

export const Route = createFileRoute('/(auth routes)/forgot-password')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <AuthCard>
      <ForgotPasswordForm />
    </AuthCard>
  )
}
