import { create } from "zustand";

interface Task {
  id: string;
  text: string;
  status: string;
  color: string;
  x: number;
  y: number;
}

interface State {
  tasks: Task[];
}

interface Actions {
  addTask: (task: Task) => void;
  removeTask: (id: string) => void;
}

interface ITaskState extends State, Actions {}

const useTaskDataStore = create<ITaskState>()((set) => ({
  tasks: [],
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  removeTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),
}));

export default useTaskDataStore;
