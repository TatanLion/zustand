import { create, StateCreator } from "zustand";
import type { Task, TaskStatus } from "../../interfaces";
import { devtools, persist } from "zustand/middleware";
import { immer } from 'zustand/middleware/immer'
// import { produce } from "immer";

interface TaskState {
    tasks: Record<string, Task>; // {[key: string]: Task}
    draggingTaskId?: string;

    getTasksByStatus: (status: TaskStatus) => Task[];
    addTask: (title: string, status: TaskStatus) => void;

    setDraggingTaskId: (taskId: string) => void;
    removeDraggingTaskId: () => void;

    changeTaskStatus: (taskId: string, status: TaskStatus) => void;

    onTaskDrop: (status: TaskStatus) => void;
}

const storeTasks: StateCreator<TaskState, [["zustand/devtools", never], ["zustand/immer", never]]> = (set, get) => ({
    draggingTaskId: undefined,
    
    setDraggingTaskId: (taskId: string) => set({ draggingTaskId: taskId }),

    tasks: {
        'ABC-456': { id: 'ABC-456', title: 'Second Task', status: 'open' },
        'ABC-123': { id: 'ABC-123', title: 'First Task', status: 'in-progress' },
        'ABC-789': { id: 'ABC-789', title: 'Third Task', status: 'open' },
    },

    addTask: (title: string, status: TaskStatus) => {
        const id = `ABC-${Math.random().toString(36).substr(2, 9)}`;
        const task: Task = { id, title, status };

        // * Forma Immer Middleware - más limpia y podemos mutar el estado
        set((state: TaskState) => {
            state.tasks[task.id] = task;
        })

    },

    getTasksByStatus: (status: TaskStatus) => {
        return Object.values(get().tasks).filter(task => task.status === status);
    },

    removeDraggingTaskId: () => set({ draggingTaskId: undefined }),

    changeTaskStatus: (taskId: string, status: TaskStatus) => {
        // const task = get().tasks[taskId];
        // task.status = status;
        // if (!task) return;

        // * Forma Immer Middleware - más limpia y podemos mutar el estado
        set((state: TaskState) => {
            state.tasks[taskId] = {
                ...state.tasks[taskId],
                status
            };
        })

        // * Forma Normal
        // set(state => ({
        //     tasks: {
        //         ...state.tasks,
        //         [taskId]: task
        //     }
        // }))
    },

    onTaskDrop: (status: TaskStatus) => {
        const taskId = get().draggingTaskId;
        if (!taskId) return;
        get().changeTaskStatus(taskId, status);
        get().removeDraggingTaskId();
    }
});

export const useTaskStore = create<TaskState>()(
    persist(
        devtools(
            immer(
                storeTasks
            )
        ),
        {
            name: 'task-storage', 
        }
    )
);