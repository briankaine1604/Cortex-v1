import { Brain } from 'lucide-react'
import { Link, useRouterState } from '@tanstack/react-router'

interface AuthCardProps {
  children: React.ReactNode
}

export function AuthCard({ children }: AuthCardProps) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const isLogin = pathname === '/login'
  const isSignup = pathname === '/sign-up'

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ background: '#f9f9f8' }}
    >
      {/* Brand */}
      <div className="flex flex-col items-center gap-2.5 mb-8">
        <div className="w-12 h-12 bg-black rounded-[14px] flex items-center justify-center">
          <Brain className="w-6 h-6 text-white" />
        </div>

        <h1 className="text-[22px] font-semibold tracking-tight text-[#0a0a0a]">
          Cortex
        </h1>

        <p className="text-sm text-[#6b7280]">AI Workspace</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-90 bg-white border border-[#e5e7eb] rounded-xl p-7">
        {children}

        {(isLogin || isSignup) && (
          <div className="mt-6 text-center text-sm text-[#6b7280]">
            {isLogin ? (
              <>
                Don’t have an account?{' '}
                <Link
                  to="/sign-up"
                  className="font-medium text-black hover:underline"
                >
                  Sign up
                </Link>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-medium text-black hover:underline"
                >
                  Log in
                </Link>
              </>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex gap-6 mt-6">
        {['Privacy', 'Terms', 'Help'].map((link) => (
          <a
            key={link}
            href="#"
            className="text-[13px] text-[#9ca3af] hover:text-[#6b7280] transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
    </div>
  )
}
