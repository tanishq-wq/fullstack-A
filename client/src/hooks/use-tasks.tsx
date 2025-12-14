import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
  dueDate: string;
  createdAt: string;
};

type TaskContextType = {
  tasks: Task[];
  isLoading: boolean;
  createTask: (data: Omit<Task, "id" | "createdAt">) => Promise<void>;
  updateTask: (id: string, data: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  getStats: () => { total: number; completed: number; pending: number; highPriority: number };
};

const TaskContext = createContext<TaskContextType | null>(null);

const MOCK_TASKS: Task[] = [
  {
    id: "1",
    title: "Design System Implementation",
    description: "Create a comprehensive design system including typography, colors, and components.",
    status: "in-progress",
    priority: "high",
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Authentication Flow",
    description: "Implement JWT based authentication with secure storage.",
    status: "done",
    priority: "high",
    dueDate: new Date(Date.now() - 86400000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Dashboard Analytics",
    description: "Build charts and graphs for the main dashboard view.",
    status: "todo",
    priority: "medium",
    dueDate: new Date(Date.now() + 86400000 * 5).toISOString(),
    createdAt: new Date().toISOString(),
  },
];

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) {
      setTasks(JSON.parse(stored));
    } else {
      setTasks(MOCK_TASKS);
      localStorage.setItem("tasks", JSON.stringify(MOCK_TASKS));
    }
    setIsLoading(false);
  }, []);

  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  };

  const createTask = async (data: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    saveTasks([newTask, ...tasks]);
    toast({ title: "Task created", description: "New task added successfully." });
  };

  const updateTask = async (id: string, data: Partial<Task>) => {
    const newTasks = tasks.map((t) => (t.id === id ? { ...t, ...data } : t));
    saveTasks(newTasks);
    toast({ title: "Task updated", description: "Changes saved successfully." });
  };

  const deleteTask = async (id: string) => {
    const newTasks = tasks.filter((t) => t.id !== id);
    saveTasks(newTasks);
    toast({ title: "Task deleted", description: "Task removed from the list." });
  };

  const getStats = () => {
    return {
      total: tasks.length,
      completed: tasks.filter((t) => t.status === "done").length,
      pending: tasks.filter((t) => t.status !== "done").length,
      highPriority: tasks.filter((t) => t.priority === "high" && t.status !== "done").length,
    };
  };

  return (
    <TaskContext.Provider value={{ tasks, isLoading, createTask, updateTask, deleteTask, getStats }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within a TaskProvider");
  return context;
}
