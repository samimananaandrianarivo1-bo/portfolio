export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-[0.16] [mask-image:linear-gradient(to_bottom,black_0%,black_60%,transparent_100%)]" />
      <div className="absolute -top-40 left-[6%] h-[30rem] w-[30rem] rounded-full bg-cyan-500/[0.07] blur-[110px]" />
      <div className="absolute right-[-12%] top-[32%] h-[32rem] w-[32rem] rounded-full bg-violet-600/[0.05] blur-[120px]" />
      <div className="absolute bottom-0 left-[30%] h-[24rem] w-[24rem] rounded-full bg-sky-500/[0.04] blur-[110px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
    </div>
  )
}
