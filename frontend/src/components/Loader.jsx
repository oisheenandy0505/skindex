export default function Loader({ message = 'Analyzing...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="w-10 h-10 border-2 border-border border-t-terra rounded-full animate-spin" />
      <p className="text-sm text-muted">{message}</p>
    </div>
  )
}