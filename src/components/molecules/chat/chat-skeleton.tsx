export const ChatSkeleton: React.FC = () => {
  return (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="animate-pulse flex justify-start">
          <div
            className={`rounded-xl bg-gray-300 h-[20px] ${i % 2 === 0 ? 'w-3/4' : 'w-2/3'}`}
          ></div>
        </div>
      ))}
    </div>
  )
}
