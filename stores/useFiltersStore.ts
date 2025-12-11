import { create } from 'zustand';

interface FiltersState {
  jobFilters: {
    search: string;
    location: string;
    employmentType: string;
    salaryMin: number | null;
    salaryMax: number | null;
    tags: string[];
  };
  applicationFilters: {
    status: string;
    dateRange: string;
  };
  userFilters: {
    role: string;
    search: string;
  };
  setJobFilters: (filters: Partial<FiltersState['jobFilters']>) => void;
  setApplicationFilters: (filters: Partial<FiltersState['applicationFilters']>) => void;
  setUserFilters: (filters: Partial<FiltersState['userFilters']>) => void;
  resetJobFilters: () => void;
  resetApplicationFilters: () => void;
  resetUserFilters: () => void;
}

const initialJobFilters = {
  search: '',
  location: '',
  employmentType: '',
  salaryMin: null,
  salaryMax: null,
  tags: [],
};

const initialApplicationFilters = {
  status: '',
  dateRange: '',
};

const initialUserFilters = {
  role: '',
  search: '',
};

export const useFiltersStore = create<FiltersState>((set) => ({
  jobFilters: initialJobFilters,
  applicationFilters: initialApplicationFilters,
  userFilters: initialUserFilters,
  setJobFilters: (filters) =>
    set((state) => ({
      jobFilters: { ...state.jobFilters, ...filters },
    })),
  setApplicationFilters: (filters) =>
    set((state) => ({
      applicationFilters: { ...state.applicationFilters, ...filters },
    })),
  setUserFilters: (filters) =>
    set((state) => ({
      userFilters: { ...state.userFilters, ...filters },
    })),
  resetJobFilters: () => set({ jobFilters: initialJobFilters }),
  resetApplicationFilters: () => set({ applicationFilters: initialApplicationFilters }),
  resetUserFilters: () => set({ userFilters: initialUserFilters }),
}));