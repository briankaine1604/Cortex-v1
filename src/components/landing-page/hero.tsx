import {
  FileText,
  Link as LinkIcon,
  MessageSquare,
  Sparkles,
  Tag,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from '@tanstack/react-router'

export function Hero() {
  return (
    <section className="min-h-screen bg-[#f9f9f8] flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
        <div className="flex items-center gap-8">
          <span className="font-bold text-base text-gray-900">Cortex</span>
          <div className="hidden md:flex items-center gap-6">
            <a
              href="#features"
              className="text-sm text-gray-500 hover:text-gray-900"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-gray-500 hover:text-gray-900"
            >
              How it works
            </a>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm text-gray-500 hover:text-gray-900"
          >
            Sign in
          </Link>
          <Button>
            <Link to={'/sign-up'}>Get started</Link>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center relative overflow-hidden">
        <h1 className="text-5xl font-bold text-gray-900 leading-tight max-w-2xl mb-4">
          Your second brain,
          <br />
          powered by AI
        </h1>
        <p className="text-gray-500 text-base max-w-md mb-8">
          Save anything. Understand everything.
          <br />
          Ask questions about what you know.
        </p>

        {/* CTAs */}
        <div className="flex items-center gap-3 mb-16">
          <Button className="bg-black hover:bg-gray-800 text-white px-6">
            Get started free
          </Button>
          <Button
            variant="outline"
            className="px-6 border-gray-200 text-gray-700"
          >
            See how it works
          </Button>
        </div>

        {/* Illustration area */}
        <div className="relative w-full max-w-xl h-80 flex items-center justify-center">
          {/* Orbit ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-100 h-80 rounded-full border border-dashed border-gray-200" />
          </div>

          {/* Meditating illustration */}
          <div className="relative z-10">
            <img
              src="/meditating.svg"
              alt="Meditating figure"
              width={400}
              height={300}
            />
          </div>

          {/* Floating icon cards */}
          <div className="absolute top-4 left-8 bg-white border border-gray-200 rounded-xl p-2.5 flex items-center gap-2 z-20">
            <FileText size={16} className="text-gray-400" />
            <span className="text-xs text-gray-500">note.pdf</span>
          </div>

          <div className="absolute top-4 right-8 bg-white border border-gray-200 rounded-xl p-2.5 flex items-center gap-2 z-20">
            <LinkIcon size={16} className="text-gray-400" />
            <span className="text-xs text-gray-500">article</span>
          </div>

          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white border border-gray-200 rounded-xl p-2.5 z-20">
            <Sparkles size={16} className="text-gray-700" />
          </div>

          <div className="absolute bottom-4 right-8 bg-white border border-gray-200 rounded-xl p-2.5 flex items-center gap-2 z-20">
            <MessageSquare size={16} className="text-gray-400" />
            <span className="text-xs text-gray-500">ask AI</span>
          </div>

          <div className="absolute bottom-4 left-5 bg-white border border-gray-200 rounded-xl p-2.5 flex items-center gap-2 z-20">
            <Tag size={16} className="text-gray-400" />
            <span className="text-xs text-gray-500">#research</span>
          </div>
        </div>
      </div>
    </section>
  )
}
