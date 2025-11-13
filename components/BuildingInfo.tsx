'use client';

import { BBRBuilding } from '@/types';

interface BuildingInfoProps {
  building: BBRBuilding;
}

export default function BuildingInfo({ building }: BuildingInfoProps) {
  const infoItems = [
    { label: 'Bygningsnummer', value: building.byg007Bygningsnummer },
    { label: 'Anvendelse', value: building.byg021BygningensAnvendelse },
    { label: 'Opførelsesår', value: building.byg026Opførelsesår },
    { label: 'Om-/tilbygningsår', value: building.byg027OmTilbygningsår },
    { label: 'Ydervæggens materiale', value: building.byg032YdervæggensMateriale },
    { label: 'Tagdækningsmateriale', label2: 'Tagets materiale', value: building.byg033Tagdækningsmateriale || building.byg094TagetsMateriale },
    { label: 'Antal etager', value: building.byg054AntalEtager },
    { label: 'Bebygget areal (m²)', value: building.byg038BebyggetAreal },
    { label: 'Samlet bygningsareal (m²)', value: building.byg040SamletBygningsareal },
    { label: 'Boligareal (m²)', value: building.byg039BygningensSamledeBoligAreal },
    { label: 'Kelderareal (m²)', value: building.byg037KelderAreal },
    { label: 'Varmeinstallation', value: building.byg056Varmeinstallation },
    { label: 'Åbne overdækninger (m²)', value: building.byg051ArealÅbneOverdækningerPåBygningenSamlet },
    { label: 'Lukkede overdækninger (m²)', value: building.byg045SamletArealAfLukkedeOverdækningerPåBygningen },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-3xl">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Bygningsoplysninger</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {infoItems.map((item, index) => {
          if (!item.value) return null;

          return (
            <div key={index} className="border-b border-gray-200 pb-3">
              <dt className="text-sm font-medium text-gray-500 mb-1">
                {item.label2 || item.label}
              </dt>
              <dd className="text-lg text-gray-900">
                {item.value}
              </dd>
            </div>
          );
        })}
      </div>

      {building.grund && (
        <div className="mt-6 pt-6 border-t border-gray-300">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Grundoplysninger</h3>
          {building.grund.jord003JordstykkeNummer && (
            <div className="border-b border-gray-200 pb-3">
              <dt className="text-sm font-medium text-gray-500 mb-1">Jordstykke nummer</dt>
              <dd className="text-lg text-gray-900">{building.grund.jord003JordstykkeNummer}</dd>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-gray-300">
        <p className="text-xs text-gray-500">
          Data hentet fra BBR (Bygnings- og Boligregistret)
        </p>
      </div>
    </div>
  );
}
