import { MapPin, Navigation, Compass } from 'lucide-react';

export function MapWidget({ location }: { location: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-xl w-full hover:shadow-2xl transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center shadow-lg">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Destination</h3>
            <p className="text-sm text-slate-500">{location}</p>
          </div>
        </div>
        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
          <Navigation className="w-5 h-5 text-slate-400" />
        </button>
      </div>
      <div className="aspect-video bg-gradient-to-br from-blue-100 via-blue-50 to-emerald-50 rounded-xl flex flex-col items-center justify-center text-slate-400 relative overflow-hidden border border-slate-100">
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,50 Q25,30 50,50 T100,50" stroke="#3b82f6" strokeWidth="0.5" fill="none" />
            <path d="M0,60 Q25,40 50,60 T100,60" stroke="#10b981" strokeWidth="0.3" fill="none" />
            <circle cx="50" cy="50" r="3" fill="#ef4444" />
            <circle cx="30" cy="40" r="1.5" fill="#6366f1" />
            <circle cx="70" cy="55" r="1.5" fill="#6366f1" />
          </svg>
        </div>
        <Compass className="w-12 h-12 text-slate-300 mb-2" />
        <span className="text-sm font-medium text-slate-500">Map of {location}</span>
        <span className="text-xs text-slate-400 mt-1">Click to explore</span>
      </div>
    </div>
  );
}
