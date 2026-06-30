import { AuthCard } from '#/components/auth/auth-card'
import { LogInForm } from '#/components/auth/login-form'
import { createFileRoute, Link } from '@tanstack/react-router'
import { toast } from 'sonner'
import z from 'zod'

export const Route = createFileRoute('/(auth routes)/login')({
  validateSearch: z.object({
    verified: z.boolean().optional(),
    reset: z.boolean().optional(),
    error: z.string().optional(),
  }),
  onEnter: ({ search }) => {
    if (search.verified) toast.success('Email verified! Please log in.')
    if (search.reset) toast.info('Password reset successful. Please log in.')
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { error } = Route.useSearch()

  return (
    <AuthCard>
      {error === 'TOKEN_EXPIRED' && (
        <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600 font-medium">
            Verification link expired
          </p>
          <p className="text-sm text-red-500 mt-0.5">
            Go to{' '}
            <Link to="/verify-email" className="underline font-medium">
              verify email
            </Link>{' '}
            to request a new one.
          </p>
        </div>
      )}
      <LogInForm />
    </AuthCard>
  )
}
