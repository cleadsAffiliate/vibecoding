'use client';

import { useState, useEffect } from 'react';
import AddressAutocomplete from '@/components/AddressAutocomplete';
import BuildingInfo from '@/components/BuildingInfo';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { DAWAAddress, BBRBuilding, BBRResponse, StoredData } from '@/types';

export default function Home() {
  const [selectedAddress, setSelectedAddress] = useState<DAWAAddress | null>(null);
  const [buildingData, setBuildingData] = useState<BBRBuilding | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Local storage for persistence
  const [storedData, setStoredData, isStorageLoaded] = useLocalStorage<StoredData>('roofCalculatorData', {
    address: null,
    bbrData: null,
    timestamp: 0,
  });

  // Load stored data on mount
  useEffect(() => {
    if (isStorageLoaded && storedData.address && storedData.bbrData) {
      setSelectedAddress(storedData.address);
      setBuildingData(storedData.bbrData);
    }
  }, [isStorageLoaded, storedData]);

  const fetchBBRData = async (address: DAWAAddress) => {
    setIsLoading(true);
    setError(null);

    try {
      // Extract address ID from DAWA response
      const addressId = address.id;

      // Fetch building data from our BBR API route
      const response = await fetch(`/api/bbr?addressId=${encodeURIComponent(addressId)}`);
      const data: BBRResponse = await response.json();

      if (data.error) {
        setError(data.error);
        setBuildingData(null);
        return;
      }

      if (data.bygninger && data.bygninger.length > 0) {
        const building = data.bygninger[0];
        setBuildingData(building);

        // Save to local storage
        setStoredData({
          address,
          bbrData: building,
          timestamp: Date.now(),
        });
      } else {
        setError('Ingen bygningsdata fundet for denne adresse.');
        setBuildingData(null);
      }
    } catch (err) {
      console.error('Error fetching BBR data:', err);
      setError('Der opstod en fejl ved hentning af bygningsdata.');
      setBuildingData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddressSelect = (address: DAWAAddress) => {
    setSelectedAddress(address);
    fetchBBRData(address);
  };

  const handleReset = () => {
    setSelectedAddress(null);
    setBuildingData(null);
    setError(null);
    setStoredData({
      address: null,
      bbrData: null,
      timestamp: 0,
    });
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Tagberegner
          </h1>
          <p className="text-gray-600">
            Indtast din adresse for at få bygningsoplysninger
          </p>
        </div>

        {/* Address Search */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex gap-3 items-start">
            <div className="flex-1">
              <AddressAutocomplete
                onAddressSelect={handleAddressSelect}
                initialValue={selectedAddress?.tekst || ''}
              />
            </div>
            {(selectedAddress || buildingData) && (
              <button
                onClick={handleReset}
                className="px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors whitespace-nowrap"
              >
                Nulstil
              </button>
            )}
          </div>

          {selectedAddress && (
            <div className="mt-4 text-sm text-gray-600">
              <strong>Valgt adresse:</strong> {selectedAddress.tekst}
            </div>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="mt-4 text-gray-600">Henter bygningsdata...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-800">
              <strong>Fejl:</strong> {error}
            </p>
          </div>
        )}

        {/* Building Information */}
        {buildingData && !isLoading && (
          <BuildingInfo building={buildingData} />
        )}

        {/* Instructions */}
        {!selectedAddress && !buildingData && !isLoading && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Sådan kommer du i gang:
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-blue-800">
              <li>Begynd at indtaste din adresse i søgefeltet</li>
              <li>Vælg den korrekte adresse fra forslagene</li>
              <li>Se bygningsoplysninger fra BBR-registret</li>
            </ol>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-500 text-sm">
        <p>Data leveres af Danmarks Adressers Web API (DAWA) og BBR-registret</p>
      </footer>
    </main>
  );
}
