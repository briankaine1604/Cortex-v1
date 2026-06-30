import { AuthCard } from '#/components/auth/auth-card'
import { SignUpForm } from '#/components/auth/sign-up-form'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(auth routes)/sign-up')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <AuthCard>
      <SignUpForm />
    </AuthCard>
  )
}
