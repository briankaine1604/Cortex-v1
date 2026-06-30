import { authClient } from '#/lib/auth-client'
import { useForm } from '@tanstack/react-form'
import { toast } from 'sonner'
import { z } from 'zod/v4'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Link } from '@tanstack/react-router'

const formSchema = z.object({
  email: z.email('Invalid email address'),
})

export function ForgotPasswordForm() {
  const form = useForm({
    defaultValues: { email: '' },

    validators: {
      onSubmit: formSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        const { error } = await authClient.requestPasswordReset({
          email: value.email,
          redirectTo: '/reset-password',
        })

        if (error) {
          toast.error(error.message ?? 'Failed to send reset link')
          return
        }

        toast.success('Password reset link sent to your email')
        form.reset()
      } catch (err) {
        console.error(err)
        toast.error('Something went wrong')
      }
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
      className="space-y-6"
    >
      <div className="mb-6">
        <h2 className="text-[17px] font-semibold text-[#0a0a0a] mb-1">
          Forgot password
        </h2>

        <p className="text-sm text-[#6b7280] leading-relaxed">
          Enter your email and we&apos;ll send you a password reset link.
        </p>
      </div>

      <FieldGroup>
        <form.Field
          name="email"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>

                <Input
                  id={field.name}
                  type="email"
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="you@example.com"
                />

                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
      </FieldGroup>

      <Button type="submit" className="w-full">
        Send reset link
      </Button>

      <div className="text-center text-sm text-[#6b7280]">
        <Link to="/login" className="font-medium text-black hover:underline">
          Back to log in
        </Link>
      </div>
    </form>
  )
}
