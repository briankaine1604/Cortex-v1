export function TypeBadge({ type }: { type: 'URL' | 'NOTE' | 'PDF' }) {
  const styles = {
    URL: 'text-blue-600 border-blue-600',
    NOTE: 'text-orange-500 border-orange-500',
    PDF: 'text-red-600 border-red-600',
  }

  return (
    <span
      className={`inline-flex items-center h-5 px-2 rounded text-[10px] font-semibold font-mono border ${styles[type]}`}
    >
      {type}
    </span>
  )
}
