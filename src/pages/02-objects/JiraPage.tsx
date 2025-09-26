import { useShallow } from 'zustand/shallow';
import { JiraTasks } from '../../components';
import { useTaskStore } from '../../stores';

export const JiraPage = () => {

  const pendingStatus = useTaskStore(useShallow(state => state.getTasksByStatus('open')));
  const inProgressStatus = useTaskStore(useShallow(state => state.getTasksByStatus('in-progress')));
  const completedStatus = useTaskStore(useShallow(state => state.getTasksByStatus('completed')));  

  return (
    <>
      <h1>Tareas</h1>
      <p>Manejo de estado con objectos de Zustand</p>
      <hr />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <JiraTasks title='Pendientes' value='open' tasks={pendingStatus} />

          <JiraTasks title='Avanzando' value='in-progress' tasks={inProgressStatus} />

          <JiraTasks title='Terminadas' value='completed' tasks={completedStatus} />

      </div>

      



    </>
  );
};