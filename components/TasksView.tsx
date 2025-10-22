import React, { useState, useEffect } from 'react';
import { Task, TaskStatus, User } from '../types';

interface TasksViewProps {
    tasks: Task[];
    users: { [key: string]: User };
    onSaveTask: (task: Task) => void;
    preSelectedTaskId?: string | null;
    onClearPreselection?: () => void;
}

// Modal for creating/editing tasks
const TaskEditor: React.FC<{
    task: Task | null;
    users: { [key: string]: User };
    onSave: (task: Task) => void;
    onClose: () => void;
}> = ({ task, users, onSave, onClose }) => {
    const [title, setTitle] = useState(task?.title || '');
    const [description, setDescription] = useState(task?.description || '');
    const [status, setStatus] = useState<TaskStatus>(task?.status || TaskStatus.PENDING);
    const [assigneeId, setAssigneeId] = useState(task?.assigneeId || '');
    const [dueDate, setDueDate] = useState(task?.dueDate || '');

    const handleSave = () => {
        onSave({
            id: task?.id || `task-${Date.now()}`,
            title,
            description,
            status,
            assigneeId: assigneeId || null,
            dueDate: dueDate || null
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-lg border border-gray-700">
                <h2 className="text-2xl font-bold mb-4">{task ? 'Edit Task' : 'New Task'}</h2>
                <div className="space-y-4">
                    <input type="text" placeholder="Task Title" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-gray-700 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-gray-700 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-32" />
                    <div className="grid grid-cols-2 gap-4">
                        <select value={status} onChange={e => setStatus(e.target.value as TaskStatus)} className="w-full bg-gray-700 p-2 rounded">
                            {Object.values(TaskStatus).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <select value={assigneeId} onChange={e => setAssigneeId(e.target.value)} className="w-full bg-gray-700 p-2 rounded">
                            <option value="">Unassigned</option>
                            {/* FIX: Use Object.keys to iterate over the users object for type safety. */}
                            {Object.keys(users).map(userId => <option key={userId} value={userId}>{users[userId].name}</option>)}
                        </select>
                    </div>
                    <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full bg-gray-700 p-2 rounded" />
                </div>
                <div className="flex justify-end gap-4 mt-6">
                    <button onClick={onClose} className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500">Cancel</button>
                    <button onClick={handleSave} disabled={!title.trim()} className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 disabled:opacity-50">Save Task</button>
                </div>
            </div>
        </div>
    );
};


const TaskCard: React.FC<{ task: Task; user: User | null; onClick: () => void; }> = ({ task, user, onClick }) => (
    <div onClick={onClick} className="bg-gray-700 p-4 rounded-lg shadow cursor-pointer hover:bg-gray-600/70">
        <p className="font-bold text-gray-200">{task.title}</p>
        <p className="text-sm text-gray-400 my-2 truncate">{task.description}</p>
        <div className="flex justify-between items-center mt-3">
            {user ? (
                <div className="flex items-center gap-2">
                    <img src={user.avatarUrl} alt={user.name} className="w-6 h-6 rounded-full"/>
                    <span className="text-xs text-gray-300">{user.name}</span>
                </div>
            ) : <div className="text-xs text-gray-500">Unassigned</div>}
            {task.dueDate && <span className="text-xs bg-gray-600 px-2 py-1 rounded-full">{task.dueDate}</span>}
        </div>
    </div>
);

const TaskColumn: React.FC<{
    title: string;
    tasks: Task[];
    users: { [key: string]: User };
    onCardClick: (task: Task) => void;
}> = ({ title, tasks, users, onCardClick }) => (
    <div className="bg-gray-800/80 rounded-lg p-3 w-full flex flex-col">
        <h3 className="font-bold text-lg mb-4 px-2">{title} ({tasks.length})</h3>
        <div className="space-y-3 overflow-y-auto flex-1">
            {tasks.map(task => (
                <TaskCard
                    key={task.id}
                    task={task}
                    user={task.assigneeId ? users[task.assigneeId] : null}
                    onClick={() => onCardClick(task)}
                />
            ))}
        </div>
    </div>
);

const TasksView: React.FC<TasksViewProps> = ({ tasks, users, onSaveTask, preSelectedTaskId, onClearPreselection }) => {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (preSelectedTaskId) {
      const taskToEdit = tasks.find(t => t.id === preSelectedTaskId);
      if (taskToEdit) {
        setEditingTask(taskToEdit);
        setIsCreating(false);
        // Clear the preselection so it doesn't re-trigger
        onClearPreselection?.();
      }
    }
  }, [preSelectedTaskId, tasks, onClearPreselection]);

  const columns: { title: string, status: TaskStatus }[] = [
      { title: 'Pending', status: TaskStatus.PENDING },
      { title: 'In Progress', status: TaskStatus.IN_PROGRESS },
      { title: 'Completed', status: TaskStatus.COMPLETED },
  ];
  
  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsCreating(false);
  };
  
  const handleCreateNew = () => {
    setEditingTask(null);
    setIsCreating(true);
  }

  const handleCloseEditor = () => {
    setEditingTask(null);
    setIsCreating(false);
  }

  return (
    <div className="h-full flex flex-col">
      {(isCreating || editingTask) && <TaskEditor task={editingTask} users={users} onSave={onSaveTask} onClose={handleCloseEditor}/>}
       <div className="flex justify-between items-center mb-6">
             <h2 className="text-2xl font-bold">Task Board</h2>
             <button onClick={handleCreateNew} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">New Task</button>
        </div>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(col => (
            <TaskColumn 
                key={col.status}
                title={col.title}
                tasks={tasks.filter(t => t.status === col.status)}
                users={users}
                onCardClick={handleEditTask}
            />
        ))}
      </div>
    </div>
  );
};

export default TasksView;