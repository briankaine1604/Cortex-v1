export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-10 px-8">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-bold text-gray-900">Cortex</span>
          <p className="text-xs text-gray-400">
            Personal knowledge, amplified.
          </p>
          <p className="text-xs text-gray-400">
            © 2026 Cortex. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-gray-400">
          <a href="#" className="hover:text-gray-600 transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-gray-600 transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-gray-600 transition-colors">
            Help
          </a>
          <a href="#" className="hover:text-gray-600 transition-colors">
            Changelog
          </a>
        </div>
      </div>
    </footer>
  )
}
