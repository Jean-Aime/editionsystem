import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Maximize2, Bed } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import { resortService, roomService } from '../services/api';

interface Room {
  id: string;
  name: string;
  type: string;
  size: string;
  description: string;
  image: string;
  maxAdults: number;
  maxChildren: number;
  bedType?: string;
  viewType?: string;
  basePrice?: number;
  features?: string;
  resort: { id: string; name: string; slug: string };
}

export default function BookRoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const load = async () => {
      try {
        const resortsRes: any = await resortService.getAll();
        const resorts: any[] = resortsRes.data?.resorts || [];

        const allRooms: Room[] = [];
        await Promise.all(
          resorts.map(async (resort: any) => {
            try {
              const roomsRes: any = await roomService.getByResort(resort.id);
              const resortRooms: any[] = roomsRes.data?.rooms || [];
              resortRooms.forEach(r => {
                allRooms.push({
                  ...r,
                  resort: { id: resort.id, name: resort.name, slug: resort.slug },
                });
              });
            } catch {}
          })
        );

        setRooms(allRooms);
      } catch {
        setRooms([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const types = ['All', ...Array.from(new Set(rooms.map(r => r.type).filter(Boolean)))];
  const visible = filter === 'All' ? rooms : rooms.filter(r => r.type === filter);

  return (
    <div className="min-h-screen bg-white">

      {/* ── Page heading ── */}
      <div className="pt-28 pb-12 px-6 md:px-16 max-w-7xl mx-auto">
        <p className="text-[10px] font-montserrat tracking-[0.35em] text-stone-400 uppercase mb-3">
          Accommodation
        </p>
        <h1 className="font-cormorant text-5xl md:text-7xl font-light text-stone-900 leading-none mb-6">
          Choose Your Suite
        </h1>
        <div className="w-12 h-px bg-stone-300 mb-8" />

        {/* Type filter tabs */}
        {types.length > 2 && (
          <div className="flex flex-wrap gap-2">
            {types.map(t => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`text-[10px] font-montserrat tracking-[0.25em] uppercase px-5 py-2 border transition-all ${
                  filter === t
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'border-stone-300 text-stone-500 hover:border-stone-700 hover:text-stone-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Rooms grid ── */}
      {loading ? (
        <div className="flex items-center justify-center py-32">
          <LoadingSpinner />
        </div>
      ) : visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <p className="font-montserrat text-sm text-stone-400 tracking-widest uppercase">
            No rooms available
          </p>
        </div>
      ) : (
        <div className="px-6 md:px-16 max-w-7xl mx-auto pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {visible.map(room => {
              const features: string[] = (() => {
                try { return JSON.parse(room.features || '[]'); } catch { return []; }
              })();

              return (
                <div key={room.id} className="group flex flex-col">

                  {/* Image */}
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {room.basePrice && (
                      <div className="absolute bottom-0 right-0 bg-white px-4 py-2">
                        <p className="font-cormorant text-lg text-stone-900">
                          From ${Number(room.basePrice).toLocaleString()}
                          <span className="font-montserrat text-[9px] text-stone-400 ml-1">/night</span>
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="border border-t-0 border-stone-200 p-6 flex flex-col flex-1">
                    <p className="text-[9px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-1">
                      {room.resort?.name} · {room.type}
                    </p>
                    <h2 className="font-cormorant text-2xl font-light text-stone-900 mb-3 leading-tight">
                      {room.name}
                    </h2>

                    {/* Stats row */}
                    <div className="flex items-center gap-5 mb-4">
                      {room.size && (
                        <span className="flex items-center gap-1.5 text-[10px] font-montserrat text-stone-500">
                          <Maximize2 size={12} />
                          {room.size}
                        </span>
                      )}
                      {room.maxAdults && (
                        <span className="flex items-center gap-1.5 text-[10px] font-montserrat text-stone-500">
                          <Users size={12} />
                          Up to {room.maxAdults + (room.maxChildren || 0)} guests
                        </span>
                      )}
                      {room.bedType && (
                        <span className="flex items-center gap-1.5 text-[10px] font-montserrat text-stone-500">
                          <Bed size={12} />
                          {room.bedType}
                        </span>
                      )}
                    </div>

                    <p className="font-montserrat text-xs text-stone-500 leading-relaxed line-clamp-2 mb-5">
                      {room.description}
                    </p>

                    {/* Top features */}
                    {features.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {features.slice(0, 3).map((f: string, i: number) => (
                          <span key={i} className="text-[9px] font-montserrat tracking-wider text-stone-500 border border-stone-200 px-2 py-1 uppercase">
                            {f}
                          </span>
                        ))}
                        {features.length > 3 && (
                          <span className="text-[9px] font-montserrat text-stone-400">
                            +{features.length - 3} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* CTA */}
                    <div className="mt-auto flex items-center gap-4">
                      <Link
                        to={`/resorts/${room.resort?.slug}/rooms/${room.id}`}
                        className="flex-1 text-center text-[10px] font-montserrat tracking-[0.25em] uppercase px-6 py-3 bg-stone-900 text-white hover:bg-stone-700 transition-colors"
                      >
                        View Details
                      </Link>
                      <Link
                        to={`/resorts/${room.resort?.slug}/book`}
                        className="flex-1 text-center text-[10px] font-montserrat tracking-[0.25em] uppercase px-6 py-3 border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white transition-all"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
