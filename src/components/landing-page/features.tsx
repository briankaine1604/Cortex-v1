import { FileText, Sparkles, MessageSquare } from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: 'Save anything',
    description:
      'Clip web articles, save PDFs, or jot down quick notes. Cortex is the universal bucket for your digital inputs.',
  },
  {
    icon: Sparkles,
    title: 'AI understands it',
    description:
      'Automatic tagging, summarization, and semantic linking. Our AI reads everything you save to build context.',
  },
  {
    icon: MessageSquare,
    title: 'Ask questions',
    description:
      'Query your knowledge base in plain English. Get citations and synthesis from your own private library.',
  },
]

export function Features() {
  return (
    <section id="features" className="bg-white py-24 px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
            Features
          </p>
          <h2 className="text-3xl font-bold text-gray-900">
            Everything your second brain needs
          </h2>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-[#f9f9f8] border border-gray-100 rounded-2xl p-6 flex flex-col gap-4 hover:border-gray-200 transition-colors"
            >
              <div className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center">
                <feature.icon size={18} className="text-gray-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
