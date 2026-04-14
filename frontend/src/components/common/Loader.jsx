// Loader.jsx
export function ProductSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="bg-navy-800 aspect-square skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-16 bg-navy-800 rounded skeleton" />
        <div className="h-4 w-3/4 bg-navy-800 rounded skeleton" />
        <div className="h-3 w-20 bg-navy-800 rounded skeleton" />
        <div className="flex justify-between items-center">
          <div className="h-5 w-20 bg-navy-800 rounded skeleton" />
          <div className="w-9 h-9 rounded-xl bg-navy-800 skeleton" />
        </div>
      </div>
    </div>
  )
}

export function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 flex items-center justify-center">
            <span className="text-cyan-400 text-lg">⚡</span>
          </div>
        </div>
      </div>
      <p className="text-navy-300 font-mono text-sm animate-pulse">Loading...</p>
    </div>
  )
}
