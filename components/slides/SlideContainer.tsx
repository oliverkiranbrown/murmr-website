export default function SlideContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 overflow-y-scroll snap-y snap-proximity sm:snap-mandatory z-10">
      {children}
    </div>
  )
}
