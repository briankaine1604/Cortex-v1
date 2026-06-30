import { db } from '#/db'
import { seedCollectionsForUser } from '#/utils/collections/collections.server.ts'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { tanstackStartCookies } from 'better-auth/tanstack-start'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'sqlite',
  }),

  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          await seedCollectionsForUser(user.id)
        },
      },
    },
  },

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,

    async sendResetPassword({ user, url }) {
      const { error } = await resend.emails.send({
        from: 'Cortex <hello@briankaine.com>',
        to: user.email,
        subject: 'Reset your password',
        html: `
          <div style="font-family:Arial,sans-serif;line-height:1.6">
            <h2>Reset your password</h2>
            <p>Click the button below to reset your password.</p>
            <p>
              <a
                href="${url}"
                style="
                  display:inline-block;
                  padding:10px 16px;
                  background:#000;
                  color:#fff;
                  text-decoration:none;
                  border-radius:8px;
                "
              >
                Reset Password
              </a>
            </p>
            <p>If you did not request this, you can ignore this email.</p>
          </div>
        `,
      })

      if (error) console.error('Resend reset error:', error)
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    callbackURL: '/login',

    async sendVerificationEmail({ user, url }) {
      const { error } = await resend.emails.send({
        from: 'Cortex <hello@briankaine.com>',
        to: user.email,
        subject: 'Verify your email',
        html: `
          <div style="font-family:Arial,sans-serif;line-height:1.6">
            <h2>Verify your email</h2>
            <p>Welcome to Cortex. Click below to verify your account.</p>
            <p>
              <a
                href="${url}"
                style="
                  display:inline-block;
                  padding:10px 16px;
                  background:#000;
                  color:#fff;
                  text-decoration:none;
                  border-radius:8px;
                "
              >
                Verify Email
              </a>
            </p>
          </div>
        `,
      })

      if (error) console.error('Resend verify error:', error)
    },
  },

  plugins: [tanstackStartCookies()],
})
