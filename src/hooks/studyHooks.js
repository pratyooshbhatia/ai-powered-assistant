import { useState, useEffect } from 'react';
import { useStudy } from '../context/StudyContext';

export const useTasks = () => {
  const { tasks, addTask, updateTask, deleteTask } = useStudy();

  const getFilteredTasks = (statusFilter = 'All') => {
    if (statusFilter === 'All') return tasks;
    return tasks.filter(t => t.status === statusFilter);
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    getFilteredTasks
  };
};

export const useSubjects = () => {
  const { subjects, topics, addSubject, deleteSubject, addTopic, updateTopic } = useStudy();

  const getTopicsBySubject = (subjectId) => {
    return topics.filter(t => t.subjectId === subjectId);
  };

  return {
    subjects,
    topics,
    addSubject,
    deleteSubject,
    addTopic,
    updateTopic,
    getTopicsBySubject
  };
};

export const useProgress = () => {
  const { tasks, topics } = useStudy();

  const getCompletionStats = () => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    const percentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    return {
      totalTasks,
      completedTasks,
      pendingTasks: totalTasks - completedTasks,
      percentage
    };
  };

  const getSubjectProgress = (subjectId) => {
    const subjectTopics = topics.filter(t => t.subjectId === subjectId);
    const total = subjectTopics.length;
    const completed = subjectTopics.filter(t => t.status === 'Completed').length;
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  return {
    getCompletionStats,
    getSubjectProgress
  };
};

export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};
