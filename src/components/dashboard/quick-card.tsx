export function QuickCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType
  title: string
  description: string
}) {
  return (
    <button className="bg-white border border-gray-200 rounded-xl p-4 text-left hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer">
      <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center mb-3">
        <Icon size={15} strokeWidth={1.8} className="text-gray-500" />
      </div>
      <p className="text-sm font-semibold text-gray-900 mb-1">{title}</p>
      <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
    </button>
  )
}
