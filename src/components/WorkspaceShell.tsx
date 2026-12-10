"use client";

import React, { useState } from "react";
import AuthScreen from "./AuthScreen";
import TaskDashboard, { TaskItem } from "./TaskDashboard";

interface User {
  id: string;
  name: string;
  email: string;
}

export default function WorkspaceShell({
  initialUser,
  initialTasks,
}: {
  initialUser: User | null;
  initialTasks: TaskItem[];
}) {
  const [user, setUser] = useState<User | null>(initialUser);
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);

  async function handleAuthSuccess(loggedInUser: User) {
    setUser(loggedInUser);
    const res = await fetch("/api/tasks", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setTasks(data.tasks);
    }
  }

  function handleLogout() {
    setUser(null);
    setTasks([]);
  }

  if (!user) {
    return <AuthScreen onSuccess={handleAuthSuccess} />;
  }

  return (
    <TaskDashboard
      user={user}
      initialTasks={tasks}
      onLogout={handleLogout}
    />
  );
}
