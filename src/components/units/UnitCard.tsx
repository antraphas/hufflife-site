import React from 'react';
import { MapPin, Phone, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { Unit } from '../../types';

interface UnitCardProps {
  unit: Unit;
}

export const UnitCard: React.FC<UnitCardProps> = ({ unit }) => {
  return (
    <div className="bg-obsidian-900/90 glass-panel-hover rounded-3xl p-5 border border-gold-500/20 flex flex-col justify-between group overflow-hidden">
      <div>
        {/* Photo with Badge */}
        <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-obsidian-950 mb-4 border border-gold-500/10">
          <img
            src={unit.image}
            alt={`Clínica Huff Life em ${unit.name}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = '/assets/unidade-canoas.png';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090D17] via-transparent to-black/20" />

          {/* State Tag */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-obsidian-950/90 border border-gold-500/30 text-gold-300 text-[10px] font-bold">
            {unit.state} • {unit.city}
          </div>

          {unit.badge && (
            <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-200 border border-gold-500/30 text-[9px] font-semibold">
              {unit.badge}
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-serif font-bold text-slate-100 group-hover:text-gold-200 transition-colors">
          📍 {unit.name}
        </h3>

        {/* Address info */}
        <div className="space-y-2 mt-3 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-slate-200 font-medium">{unit.address}</p>
              {unit.complement && <p className="text-slate-400 text-[11px]">{unit.complement}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-slate-400 text-[11px]">{unit.schedule}</span>
          </div>

          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-slate-300 font-mono text-[11px]">{unit.phone}</span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-5 pt-4 border-t border-gold-500/10 grid grid-cols-2 gap-2">
        <a
          href={unit.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 px-3 rounded-xl bg-obsidian-850 hover:bg-gold-500/20 text-slate-300 hover:text-white text-xs font-semibold border border-gold-500/20 transition-all flex items-center justify-center gap-1.5"
        >
          <span>Ver no Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <a
          href={unit.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Agendar</span>
        </a>
      </div>
    </div>
  );
};
