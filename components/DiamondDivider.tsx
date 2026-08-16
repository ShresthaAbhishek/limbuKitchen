interface Props { className?: string }

export default function DiamondDivider({ className = '' }: Props) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="flex-1 h-[1px] bg-[#E8DFCD]" />
      <div className="w-3 h-3 bg-[#E8DFCD] rotate-45 transform" />
      <div className="flex-1 h-[1px] bg-[#E8DFCD]" />
    </div>
  )
}
