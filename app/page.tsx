export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6">
      <div className="max-w-3xl text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
          数字星核 <span className="text-emerald-400">Digital Core</span>
        </h1>

        <p className="text-xl md:text-2xl font-light text-zinc-400 leading-relaxed">
          在复杂逻辑中建立秩序，<br className="hidden md:block" />
          在冰冷效率中植入回响。
        </p>

        <div className="pt-10">
          <div className="h-px w-24 bg-emerald-500/50 mx-auto mb-4"></div>
          <p className="text-sm uppercase tracking-widest text-zinc-500">
            资深体验设计专家 · B端效率工具积淀
          </p>
        </div>
      </div>
    </main>
  );
}