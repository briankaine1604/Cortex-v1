// routes/verify-email.tsx
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { VerifyEmail } from '#/components/auth/verify-email'

const searchSchema = z.object({
  email: z.email().optional(),
})

export const Route = createFileRoute('/(auth routes)/verify-email')({
  validateSearch: searchSchema,
  component: VerifyEmailPage,
})

function VerifyEmailPage() {
  const { email } = Route.useSearch()
  return <VerifyEmail email={email} />
}
