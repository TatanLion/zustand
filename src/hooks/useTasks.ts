import { DragEvent, useState } from "react";
import { useTaskStore } from "../stores";
import Swal from 'sweetalert2';
import { TaskStatus } from "../interfaces";

interface Props {
    value: TaskStatus;
}

export const useTasks = ({ value }: Props) => {

    const isDragging = useTaskStore(state => !!state.draggingTaskId);
    const onTaskDrop = useTaskStore(state => state.onTaskDrop);
    const addTask = useTaskStore(state => state.addTask);

    const [onDragOver, setOnDragOver] = useState(false);

    const handleAddTask = async () => {
        const resp = await Swal.fire<string>({
            title: 'Nueva Tarea',
            input: 'text',
            inputLabel: 'Título de la Tarea',
            inputPlaceholder: 'Ingrese el título de la tarea',
            showCancelButton: true,
            inputValidator: (value: string) => {
                if (!value || value.trim().length === 0) {
                    return 'El título es obligatorio';
                }
                return null;
            }
        });
        if (resp.isConfirmed && resp.value) {
            addTask(resp.value, value);
        }
    }

    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setOnDragOver(true);
    }

    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setOnDragOver(false);
    }

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setOnDragOver(false);
        onTaskDrop(value);
    }

    return {
        isDragging,
        onDragOver,
        handleAddTask,
        handleDragOver,
        handleDragLeave,
        handleDrop,
    }
}