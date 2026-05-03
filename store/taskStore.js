import { create } from "zustand";

const useTaskStore = create((set) => ({
  tasks: [],

  currentFocusId: null,

  darkMode: false,
  toggleDarkMode: () =>
  set((state) => ({ darkMode: !state.darkMode })),

  setCurrentFocus: (id) =>
    set(() => ({
      currentFocusId: id,
    })),

  addTask: (title, category) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          id: Date.now().toString(),
          title,
          category,
          completed: false,
          pomodoroCount: 0,
        },
      ],
    })),

  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),

  updateTask: (updatedTask) => {
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === updatedTask.id
          ? { ...t, ...updatedTask }
          : t
      ),
    }));
  },

  addPomodoro: (id) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id
          ? { ...t, pomodoroCount: (t.pomodoroCount || 0) + 1 }
          : t
      ),
    })),
}));

export default useTaskStore;