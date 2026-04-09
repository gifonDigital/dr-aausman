export default function DocumentHeader() {
  return (
    <header className="text-center pt-24 border-b border-slate-800 mb-4">
      <h1 className="text-4xl md:text-6xl font-bold font-serif text-slate-100 leading-tight mb-4">
        THE QUEST
      </h1>
      <p className="text-xl md:text-2xl text-slate-400 font-light italic font-serif mb-8">
        One Man's Journey to Put Nigeria on the Global
        <br className="hidden md:block" /> Geospatial Intelligence (GEOINT)
        Stage
      </p>

      <div className="w-16 h-px bg-amber-500 mx-auto mb-8" />

      <div className="text-slate-400 space-y-1 mb-10">
        <p className="text-lg font-semibold text-slate-200">Dr. AA Usman</p>
        <p className="text-sm">Founder/CEO,</p>
        <span className="text-amber-400 font-medium font-[cooper]">
          RESLARC Group Nigeria
        </span>
        <p className="text-xs text-slate-500">
          (Remote Sensing and Land Resources Consultants)
        </p>
        <span>&</span>
        <p className="text-sm mt-2">Founder/Chair, BOT</p>
        <span className="text-green-800 font-medium font-[cooper]">
          Geospatial Intelligence Foundation of Nigeria (GIFON)
        </span>
      </div>
    </header>
  )
}
