"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export type TaskItem = {
  id: number;
  title: string;
  course: string;
  priority: string;
  isCompleted: boolean;
  dueDate: Date;
  createdAt: Date;
};

// 1. READ: Mengambil seluruh tugas dengan fitur pencarian (contains)
export async function getTasks(query?: string): Promise<TaskItem[]> {
  const trimmedQuery = query?.trim() || "";

  return await prisma.task.findMany({
    where: trimmedQuery
      ? {
          OR: [
            { title: { contains: trimmedQuery, mode: "insensitive" } },
            { course: { contains: trimmedQuery, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: [
      { isCompleted: "asc" },
      { dueDate: "asc" },
      { createdAt: "desc" },
    ],
  });
}

// 2. CREATE: Menambahkan tugas baru ke tabel Task
export async function createTask(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();
  const priority = String(formData.get("priority") || "Medium").trim();
  const dueDateRaw = String(formData.get("dueDate") || "").trim();

  if (!title || !course || !dueDateRaw) {
    return { error: "Judul tugas, mata kuliah, dan tenggat waktu wajib diisi." };
  }

  const dueDate = new Date(dueDateRaw);
  if (Number.isNaN(dueDate.getTime())) {
    return { error: "Format tanggal tenggat waktu tidak valid." };
  }

  await prisma.task.create({
    data: {
      title,
      course,
      priority: ["Low", "Medium", "High"].includes(priority) ? priority : "Medium",
      dueDate,
    },
  });

  revalidatePath("/");
  return { success: true };
}

// 3. UPDATE: Memperbarui detail tugas berdasarkan ID
export async function updateTask(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();
  const priority = String(formData.get("priority") || "Medium").trim();
  const dueDateRaw = String(formData.get("dueDate") || "").trim();

  if (!id || !title || !course || !dueDateRaw) {
    return { error: "Semua kolom wajib diisi dengan benar." };
  }

  const dueDate = new Date(dueDateRaw);
  if (Number.isNaN(dueDate.getTime())) {
    return { error: "Format tanggal tenggat waktu tidak valid." };
  }

  await prisma.task.update({
    where: { id },
    data: {
      title,
      course,
      priority: ["Low", "Medium", "High"].includes(priority) ? priority : "Medium",
      dueDate,
    },
  });

  revalidatePath("/");
  return { success: true };
}

// 3b. UPDATE (Toggle): Mengubah status selesai/belum selesai
export async function toggleTaskStatus(id: number, currentStatus: boolean) {
  if (!id) return { error: "ID tugas tidak valid." };

  await prisma.task.update({
    where: { id },
    data: { isCompleted: !currentStatus },
  });

  revalidatePath("/");
  return { success: true };
}

// 4. DELETE: Menghapus tugas berdasarkan ID
export async function deleteTask(id: number) {
  if (!id) return { error: "ID tugas tidak valid." };

  await prisma.task.delete({
    where: { id },
  });

  revalidatePath("/");
  return { success: true };
}
