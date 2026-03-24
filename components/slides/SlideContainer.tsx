export default function SlideContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="sm:fixed sm:inset-0 sm:overflow-y-scroll sm:snap-y sm:snap-mandatory sm:z-10">
      {children}
    </div>
  )
}
