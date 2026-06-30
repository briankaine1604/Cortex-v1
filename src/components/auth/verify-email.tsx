import { useState } from 'react'
import { authClient } from '#/lib/auth-client'
import { AuthCard } from './auth-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

interface VerifyEmailProps {
  email?: string
}

export function VerifyEmail({ email }: VerifyEmailProps) {
  const [loading, setLoading] = useState(false)
  const [manualEmail, setManualEmail] = useState('')

  const handleResend = async (emailToSend: string) => {
    try {
      setLoading(true)
      const { error } = await authClient.sendVerificationEmail({
        email: emailToSend,
        callbackURL: '/login',
      })

      if (error) {
        toast.error(error.message || 'Failed to resend email')
        return
      }

      toast.success('Verification email sent')
    } catch (err) {
      console.error(err)
      toast.error('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (!email) {
    return (
      <AuthCard>
        <div className="space-y-5">
          <div>
            <h2 className="text-[17px] font-semibold text-[#0a0a0a] mb-1">
              Resend verification email
            </h2>
            <p className="text-sm text-[#6b7280] leading-relaxed">
              Enter your email address and we'll send you a new verification
              link.
            </p>
          </div>

          <Input
            type="email"
            placeholder="you@example.com"
            value={manualEmail}
            onChange={(e) => setManualEmail(e.target.value)}
          />

          <Button
            onClick={() => handleResend(manualEmail)}
            disabled={loading || !manualEmail}
            className="w-full"
          >
            {loading ? 'Sending...' : 'Send verification email'}
          </Button>
        </div>
      </AuthCard>
    )
  }

  return (
    <AuthCard>
      <div className="space-y-5">
        <div>
          <h2 className="text-[17px] font-semibold text-[#0a0a0a] mb-1">
            Check your email
          </h2>
          <p className="text-sm text-[#6b7280] leading-relaxed">
            We sent a verification link to{' '}
            <span className="font-medium text-[#0a0a0a]">{email}</span>
          </p>
        </div>

        <p className="text-sm text-[#6b7280]">
          Open your inbox and click the link to verify your account.
        </p>

        <Button
          onClick={() => handleResend(email)}
          disabled={loading}
          className="w-full"
        >
          {loading ? 'Sending...' : 'Resend verification email'}
        </Button>
      </div>
    </AuthCard>
  )
}
