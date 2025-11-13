// DAWA Address API types
export interface DAWAAddress {
  id: string;
  adressebetegnelse: string;
  href: string;
  tekst: string;
}

// BBR Building Data types
export interface BBRBuilding {
  id_lokalId: string;
  byg007Bygningsnummer?: number;
  byg021BygningensAnvendelse?: string;
  byg026Opførelsesår?: number;
  byg027OmTilbygningsår?: number;
  byg032YdervæggensMateriale?: string;
  byg033Tagdækningsmateriale?: string;
  byg037KelderAreal?: number;
  byg038BebyggetAreal?: number;
  byg039BygningensSamledeBoligAreal?: number;
  byg040SamletBygningsareal?: number;
  byg041BeregningsprincipForAreal?: string;
  byg042ArealKilde?: string;
  byg045SamletArealAfLukkedeOverdækningerPåBygningen?: number;
  byg046SamletLængdeAfOverdækningerPåBygningen?: number;
  byg047ArealIndbyggetCarport?: number;
  byg048ArealIndbyggetUdhus?: number;
  byg049ArealPåSammenbyggetCarport?: number;
  byg050ArealPåSammenbyggetUdhus?: number;
  byg051ArealÅbneOverdækningerPåBygningenSamlet?: number;
  byg054AntalEtager?: number;
  byg056Varmeinstallation?: string;
  byg094TagetsMateriale?: string;
  grund?: {
    id_lokalId?: string;
    jord003JordstykkeNummer?: string;
  };
}

export interface BBRResponse {
  bygninger?: BBRBuilding[];
  error?: string;
  status?: number;
}

// Storage types
export interface StoredData {
  address: DAWAAddress | null;
  bbrData: BBRBuilding | null;
  timestamp: number;
}
