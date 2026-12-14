'use client';

import Link from "next/link";
import { MapPin, Phone, X } from "lucide-react";
import "@/app/animations.css";
import { useState } from "react";

const branches = [
  {
    id: 1,
    name: "IPC Mukilankarai Centre",
    place: "Chithirancode",
    district: "Kanyakumari District",
    pastor: "Rev. Samuel Raj",
    phone: "+91 94876 12345",
    churchImage: "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 2,
    name: "IPC Nagercoil Central",
    place: "Nagercoil",
    district: "Kanyakumari District",
    pastor: "Rev. Daniel John",
    phone: "+91 94876 23456",
    churchImage: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 3,
    name: "IPC Marthandam Church",
    place: "Marthandam",
    district: "Kanyakumari District",
    pastor: "Rev. Peter Thomas",
    phone: "+91 94876 34567",
    churchImage: "https://images.unsplash.com/photo-1511649475100-24b94f13437e?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 4,
    name: "IPC Colachel Assembly",
    place: "Colachel",
    district: "Kanyakumari District",
    pastor: "Rev. Joshua Paul",
    phone: "+91 94876 45678",
    churchImage: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 5,
    name: "IPC Padmanabhapuram",
    place: "Padmanabhapuram",
    district: "Kanyakumari District",
    pastor: "Rev. Elijah Moses",
    phone: "+91 94876 56789",
    churchImage: "https://images.unsplash.com/photo-1518621736915-f371c4198c2d?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 6,
    name: "IPC Thuckalay Centre",
    place: "Thuckalay",
    district: "Kanyakumari District",
    pastor: "Rev. Abraham Isaac",
    phone: "+91 94876 67890",
    churchImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 7,
    name: "IPC Kuzhithurai Church",
    place: "Kuzhithurai",
    district: "Kanyakumari District",
    pastor: "Rev. Philip James",
    phone: "+91 94876 78901",
    churchImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 8,
    name: "IPC Eraniel Assembly",
    place: "Eraniel",
    district: "Kanyakumari District",
    pastor: "Rev. Matthew Simon",
    phone: "+91 94876 89012",
    churchImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 9,
    name: "IPC Agastheeswaram",
    place: "Agastheeswaram",
    district: "Kanyakumari District",
    pastor: "Rev. Andrew Paul",
    phone: "+91 94876 90123",
    churchImage: "https://images.unsplash.com/photo-1455734729978-db1ab4f48799?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1563237023-b1e970526dcb?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 10,
    name: "IPC Thiruvattar Centre",
    place: "Thiruvattar",
    district: "Kanyakumari District",
    pastor: "Rev. Thomas George",
    phone: "+91 94876 01234",
    churchImage: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1574701148212-8518049c7b2c?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 11,
    name: "IPC Killiyoor Church",
    place: "Killiyoor",
    district: "Kanyakumari District",
    pastor: "Rev. Samuel David",
    phone: "+91 94876 11234",
    churchImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 12,
    name: "IPC Boothapandi Assembly",
    place: "Boothapandi",
    district: "Kanyakumari District",
    pastor: "Rev. Jacob Joseph",
    phone: "+91 94876 22345",
    churchImage: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=600",
    pastorImage: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 13,
    name: "IPC Anjugramam Church",
    place: "Anjugramam",
    district: "Kanyakumari District",
    pastor: "Rev. John Mark",
    phone: "+91 94876 33456",
    churchImage: "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&q=80&w=600&crop=entropy",
    pastorImage: "https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 14,
    name: "IPC Munchirai Centre",
    place: "Munchirai",
    district: "Kanyakumari District",
    pastor: "Rev. Stephen Luke",
    phone: "+91 94876 44567",
    churchImage: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=600&crop=entropy",
    pastorImage: "https://images.unsplash.com/photo-1590649880765-91b1956b8276?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
  {
    id: 15,
    name: "IPC Thalakudi Assembly",
    place: "Thalakudi",
    district: "Kanyakumari District",
    pastor: "Rev. Barnabas Rajan",
    phone: "+91 94876 55678",
    churchImage: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=600&crop=entropy",
    pastorImage: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200",
    mapUrl: "https://maps.google.com",
  },
];

type Branch = (typeof branches)[number];

export default function BranchesPage() {
  const [selectedPastor, setSelectedPastor] = useState<Branch | null>(null);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#163A7D] to-[#1e4d9e] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/footer.png')" }}
        />
        <div className="relative py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-4 animate-fadeInUp">
              <Link href="/" className="text-white/70 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-white/50">/</span>
              <span className="text-white">Branches</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeInUp stagger-1">
              Our Branches
            </h1>
            <p className="text-lg md:text-xl opacity-90 animate-fadeInUp stagger-2 max-w-2xl">
              15 churches across Kanyakumari District spreading the love of God
            </p>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-3 gap-6 text-center max-w-2xl mx-auto">
            <div>
              <p className="text-4xl font-extrabold text-blue-900">15</p>
              <p className="text-sm text-gray-500 mt-1">Churches</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-amber-500">1</p>
              <p className="text-sm text-gray-500 mt-1">District</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-blue-900">1500+</p>
              <p className="text-sm text-gray-500 mt-1">Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Branches Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {branches.map((branch, index) => (
              <div
                key={branch.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1 animate-fadeInUp"
                style={{ animationDelay: `${(index % 6) * 0.1}s` }}
              >
                {/* Church Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={branch.churchImage}
                    alt={branch.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Church Number Badge */}
                  <div className="absolute top-3 left-3 bg-blue-900 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    #{branch.id}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  {/* Church Name */}
                  <h3 className="text-lg font-bold text-blue-900 mb-1 leading-tight">
                    {branch.name}
                  </h3>

                  {/* Location */}
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-700 transition-colors mb-4 group"
                  >
                    <MapPin size={14} className="text-amber-500 group-hover:text-blue-700 flex-shrink-0 transition-colors" />
                    <span>{branch.place}, {branch.district}</span>
                  </a>

                  {/* Divider */}
                  <div className="border-t border-gray-100 pt-4">
                    {/* Pastor Row */}
                    <div className="flex items-center gap-3">
                      {/* Pastor Photo – click to enlarge */}
                      <div className="relative flex-shrink-0">
                        <button
                          onClick={() => setSelectedPastor(branch)}
                          className="focus:outline-none group/avatar"
                          title="View pastor photo"
                        >
                          <img
                            src={branch.pastorImage}
                            alt={branch.pastor}
                            className="w-14 h-14 rounded-full object-cover border-2 border-amber-400 shadow cursor-zoom-in group-hover/avatar:scale-110 group-hover/avatar:border-blue-500 transition-all duration-300"
                            loading="lazy"
                          />
                        </button>
                        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-400 border-2 border-white rounded-full pointer-events-none" />
                      </div>

                      {/* Pastor Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                          Pastor
                        </p>
                        <p className="text-sm font-bold text-gray-800 truncate">
                          {branch.pastor}
                        </p>
                        <a
                          href={`tel:${branch.phone}`}
                          className="flex items-center gap-1 text-xs text-blue-700 hover:text-amber-600 transition-colors mt-0.5"
                        >
                          <Phone size={11} />
                          {branch.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pastor Lightbox Modal */}
      {selectedPastor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
          onClick={() => setSelectedPastor(null)}
        >
          <div
            className="relative bg-white rounded-3xl shadow-2xl max-w-sm w-full overflow-hidden animate-fadeInUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPastor(null)}
              className="absolute top-3 right-3 z-10 bg-white/80 hover:bg-white text-gray-700 hover:text-red-500 rounded-full p-1.5 shadow transition-all duration-200"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Gradient Header */}
            <div className="h-24 bg-gradient-to-r from-[#163A7D] to-[#1e4d9e]" />

            {/* Pastor Image */}
            <div className="flex justify-center -mt-16 px-6">
              <img
                src={selectedPastor.pastorImage.replace("w=200", "w=600")}
                alt={selectedPastor.pastor}
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
              />
            </div>

            {/* Details */}
            <div className="px-6 pt-4 pb-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-500 mb-1">Pastor</p>
              <h2 className="text-xl font-bold text-blue-900 mb-1">{selectedPastor.pastor}</h2>
              <p className="text-sm font-semibold text-gray-600 mb-1">{selectedPastor.name}</p>
              <div className="flex items-center justify-center gap-1.5 text-sm text-gray-400 mb-4">
                <MapPin size={13} className="text-amber-500" />
                <span>{selectedPastor.place}, {selectedPastor.district}</span>
              </div>
              <a
                href={`tel:${selectedPastor.phone}`}
                className="inline-flex items-center gap-2 bg-blue-900 hover:bg-amber-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-300 shadow"
              >
                <Phone size={14} />
                {selectedPastor.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
