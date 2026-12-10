import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const VALID_STATUSES = ["TODO", "IN_PROGRESS", "COMPLETED"];
const VALID_PRIORITIES = ["LOW", "MEDIUM", "HIGH"];
const VALID_CATEGORIES = ["GENERAL", "WORK", "PERSONAL", "OPERATIONS"];

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tasks = await prisma.task.findMany({
    where: { userId: user.id },
    orderBy: [{ createdAt: "desc" }],
  });

  return NextResponse.json({ tasks });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const description = body.description ? String(body.description).trim() : null;
    const status = VALID_STATUSES.includes(body.status) ? body.status : "TODO";
    const priority = VALID_PRIORITIES.includes(body.priority) ? body.priority : "MEDIUM";
    const category = VALID_CATEGORIES.includes(body.category) ? body.category : "GENERAL";
    const dueDate = body.dueDate ? new Date(body.dueDate) : null;

    if (!title) {
      return NextResponse.json({ error: "Task title is required." }, { status: 400 });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        status,
        priority,
        category,
        dueDate: dueDate && !isNaN(dueDate.getTime()) ? dueDate : null,
        userId: user.id,
      },
    });

    return NextResponse.json({ task }, { status: 201 });
  } catch (error) {
    console.error("Create task error:", error);
    return NextResponse.json({ error: "Failed to create task." }, { status: 500 });
  }
}

export async function DELETE() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await prisma.task.deleteMany({
    where: { userId: user.id, status: "COMPLETED" },
  });

  return NextResponse.json({ success: true });
}
