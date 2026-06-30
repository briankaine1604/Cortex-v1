import { Button } from '@/components/ui/button'

export function CtaSection() {
  return (
    <section className="bg-white py-24 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-black rounded-3xl px-12 py-16 flex flex-col items-center text-center gap-6">
          <h2 className="text-3xl font-bold text-white max-w-lg leading-tight">
            Start building your knowledge base today
          </h2>
          <p className="text-gray-400 text-sm max-w-sm">
            Join thousands of thinkers who have decentralized their memory with
            Cortex.
          </p>
          <Button className="bg-white hover:bg-gray-100 text-black font-semibold px-8 py-5 rounded-xl">
            Get started free
          </Button>
          <p className="text-gray-600 text-xs">
            No credit card required. Free tier available.
          </p>
        </div>
      </div>
    </section>
  )
}
