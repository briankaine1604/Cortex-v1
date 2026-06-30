const steps = [
  {
    number: '01',
    title: 'Save',
    description:
      'Import documents, links, and text fragments with one click. Works with any content type.',
  },
  {
    number: '02',
    title: 'Process',
    description:
      'AI analyzes and indexes your content, generating summaries, tags, and finding hidden connections.',
  },
  {
    number: '03',
    title: 'Retrieve',
    description:
      'Search or ask questions in plain English. Get exact answers from your own knowledge base anytime.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#f9f9f8] py-24 px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
            How it works
          </p>
          <h2 className="text-3xl font-bold text-gray-900">
            A simple three-step cycle
          </h2>
          <p className="text-gray-500 text-sm mt-3 max-w-md mx-auto">
            No complex setup. Just save, let AI do the work, and retrieve what
            you need.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop only) */}
          <div className="hidden md:block absolute top-8 left-[20%] right-[20%] h-px bg-gray-200" />

          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col items-center text-center gap-4"
            >
              {/* Step number bubble */}
              <div className="relative z-10 w-16 h-16 bg-black rounded-full flex items-center justify-center shrink-0">
                <span className="text-white text-sm font-semibold">
                  {step.number}
                </span>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
