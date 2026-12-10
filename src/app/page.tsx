import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import WorkspaceShell from "@/components/WorkspaceShell";
import { TaskItem } from "@/components/TaskDashboard";

async function WorkspaceLoader() {
  const user = await getCurrentUser();

  let initialTasks: TaskItem[] = [];
  if (user) {
    const records = await prisma.task.findMany({
      where: { userId: user.id },
      orderBy: [{ createdAt: "desc" }],
    });

    initialTasks = records.map((t) => ({
      id: t.id,
      title: t.title,
      description: t.description,
      status: t.status as TaskItem["status"],
      priority: t.priority as TaskItem["priority"],
      category: t.category as TaskItem["category"],
      dueDate: t.dueDate ? t.dueDate.toISOString() : null,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
    }));
  }

  return <WorkspaceShell initialUser={user} initialTasks={initialTasks} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-sm font-medium text-slate-500">Loading TaskFlow workspace...</div>
        </div>
      }
    >
      <WorkspaceLoader />
    </Suspense>
  );
}
