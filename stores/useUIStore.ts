import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  editJobDialogOpen: boolean;
  selectedJobId: string | null;
  createJobDialogOpen: boolean;
  resumeUploaderOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  setEditJobDialogOpen: (open: boolean, jobId?: string) => void;
  setCreateJobDialogOpen: (open: boolean) => void;
  setResumeUploaderOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  editJobDialogOpen: false,
  selectedJobId: null,
  createJobDialogOpen: false,
  resumeUploaderOpen: false,
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setEditJobDialogOpen: (editJobDialogOpen, selectedJobId = null) =>
    set({ editJobDialogOpen, selectedJobId }),
  setCreateJobDialogOpen: (createJobDialogOpen) => set({ createJobDialogOpen }),
  setResumeUploaderOpen: (resumeUploaderOpen) => set({ resumeUploaderOpen }),
}));