"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Circle,
  Plus,
  Search,
  Trash2,
  Pencil,
  Calendar,
  BookOpen,
  Sparkles,
  X,
  Check,
  AlertCircle,
  Loader2,
  ListTodo,
  Clock,
} from "lucide-react";
import {
  createTask,
  updateTask,
  toggleTaskStatus,
  deleteTask,
  type TaskItem,
} from "@/app/actions";

type Props = {
  initialTasks: TaskItem[];
  initialQuery: string;
  dbError?: string | null;
};

type ToastState = {
  message: string;
  type: "success" | "error";
} | null;

const PRIORITY_STYLES: Record<string, string> = {
  High: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  Medium: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Low: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

function formatDateInput(date: Date | string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().split("T")[0];
}

function formatDisplayDate(date: Date | string) {
  const d = new Date(date);
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function TaskDashboard({
  initialTasks,
  initialQuery,
  dbError,
}: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Statistik
  const totalTasks = initialTasks.length;
  const completedTasks = initialTasks.filter((t) => t.isCompleted).length;
  const activeTasks = totalTasks - completedTasks;
  const progressPercent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  // Filter client-side
  const filteredTasks = initialTasks.filter((task) => {
    if (filter === "active") return !task.isCompleted;
    if (filter === "completed") return task.isCompleted;
    return true;
  });

  // Search handler (memicu Server Component memanggil Prisma `contains`)
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(() => {
      const params = new URLSearchParams();
      if (searchQuery.trim()) {
        params.set("q", searchQuery.trim());
      }
      router.push(params.toString() ? `/?${params.toString()}` : "/");
    });
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    startTransition(() => {
      router.push("/");
    });
  };

  // Create handler
  const handleCreate = async (formData: FormData) => {
    startTransition(async () => {
      const res = await createTask(formData);
      if (res?.error) {
        showToast(res.error, "error");
      } else {
        setIsCreateOpen(false);
        showToast("Tugas baru berhasil ditambahkan ke Supabase!");
      }
    });
  };

  // Update handler
  const handleUpdate = async (formData: FormData) => {
    startTransition(async () => {
      const res = await updateTask(formData);
      if (res?.error) {
        showToast(res.error, "error");
      } else {
        setEditingTask(null);
        showToast("Perubahan tugas berhasil disimpan!");
      }
    });
  };

  // Toggle status handler
  const handleToggle = (task: TaskItem) => {
    startTransition(async () => {
      const res = await toggleTaskStatus(task.id, task.isCompleted);
      if (res?.error) {
        showToast(res.error, "error");
      } else {
        showToast(
          task.isCompleted
            ? "Tugas ditandai belum selesai."
            : "Kerja bagus! Tugas ditandai selesai."
        );
      }
    });
  };

  // Delete handler
  const handleDelete = (id: number) => {
    startTransition(async () => {
      const res = await deleteTask(id);
      if (res?.error) {
        showToast(res.error, "error");
      } else {
        showToast("Tugas berhasil dihapus dari database.");
      }
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-md animate-toast ${
            toast.type === "success"
              ? "border-emerald-500/30 bg-emerald-950/90 text-emerald-200"
              : "border-rose-500/30 bg-rose-950/90 text-rose-200"
          }`}
        >
          {toast.type === "success" ? (
            <Check className="h-4 w-4 text-emerald-400" />
          ) : (
            <AlertCircle className="h-4 w-4 text-rose-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in-up">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Modul 5 • Next.js + Prisma ORM + Supabase</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            TaskFlow <span className="text-indigo-400">Mahasiswa</span>
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Kelola daftar tugas kuliah, prioritas, dan tenggat waktu secara real-time.
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-500 active:scale-95 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Tugas</span>
        </button>
      </header>

      {/* Database Connection Warning (jika .env belum diisi) */}
      {dbError && (
        <div className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200 animate-fade-in-up">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <p className="font-semibold">Database belum terhubung</p>
              <p className="mt-1 text-xs text-amber-300/80">
                Pastikan Anda sudah mengisi <code className="rounded bg-amber-950/60 px-1.5 py-0.5">.env</code> dengan Connection String Supabase dan menjalankan{" "}
                <code className="rounded bg-amber-950/60 px-1.5 py-0.5">npx prisma db push</code>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stats Cards & Progress Bar */}
      <section
        className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3 animate-fade-in-up"
        style={{ animationDelay: "60ms" }}
      >
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-sm transition-all hover:border-slate-700">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">
              Total Tugas
            </span>
            <ListTodo className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="mt-2 text-3xl font-bold text-white">{totalTasks}</p>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-sm transition-all hover:border-slate-700">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">
              Belum Selesai
            </span>
            <Clock className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-2 text-3xl font-bold text-amber-300">{activeTasks}</p>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 backdrop-blur-sm transition-all hover:border-slate-700">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">
              Selesai ({progressPercent}%)
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 text-3xl font-bold text-emerald-400">
            {completedTasks}
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section
        className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between animate-fade-in-up"
        style={{ animationDelay: "120ms" }}
      >
        <form onSubmit={handleSearch} className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul tugas atau mata kuliah..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900/80 py-2.5 pl-10 pr-20 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-16 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-white cursor-pointer"
              title="Reset pencarian"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 cursor-pointer"
          >
            {isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Cari"}
          </button>
        </form>

        <div className="flex rounded-xl border border-slate-800 bg-slate-900/80 p-1">
          {(["all", "active", "completed"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium capitalize transition-all cursor-pointer ${
                filter === tab
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab === "all" ? "Semua" : tab === "active" ? "Aktif" : "Selesai"}
            </button>
          ))}
        </div>
      </section>

      {/* Task List */}
      <section className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 py-16 text-center animate-fade-in-up">
            <div className="mb-3 rounded-full bg-slate-800/80 p-3.5 text-slate-400">
              <ListTodo className="h-6 w-6" />
            </div>
            <p className="text-sm font-medium text-slate-300">
              {initialQuery
                ? `Tidak ada tugas yang cocok dengan "${initialQuery}"`
                : "Belum ada tugas tersimpan"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Klik tombol &quot;Tambah Tugas&quot; di atas untuk mulai mencatat.
            </p>
          </div>
        ) : (
          filteredTasks.map((task, idx) => (
            <div
              key={task.id}
              style={{ animationDelay: `${idx * 45}ms` }}
              className={`group flex flex-col gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between transition-all duration-200 animate-fade-in-up hover:-translate-y-0.5 hover:shadow-lg ${
                task.isCompleted
                  ? "border-slate-800/60 bg-slate-900/30 opacity-75"
                  : "border-slate-800 bg-slate-900/70 hover:border-indigo-500/40"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <button
                  onClick={() => handleToggle(task)}
                  disabled={isPending}
                  className="mt-0.5 shrink-0 text-slate-400 transition-transform hover:scale-110 hover:text-indigo-400 cursor-pointer"
                  title={
                    task.isCompleted ? "Tandai belum selesai" : "Tandai selesai"
                  }
                >
                  {task.isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </button>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`text-base font-semibold transition-colors ${
                        task.isCompleted
                          ? "text-slate-400 line-through"
                          : "text-slate-100"
                      }`}
                    >
                      {task.title}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
                      {task.course}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      Deadline: {formatDisplayDate(task.dueDate)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 sm:opacity-80 sm:group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => setEditingTask(task)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300 cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(task.id)}
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-rose-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Modal Create Task */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl animate-scale-in">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Tambah Tugas Baru</h2>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form action={handleCreate} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Judul Tugas
                </label>
                <input
                  name="title"
                  required
                  placeholder="Contoh: Laporan Modul 5 ORM & CRUD"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Mata Kuliah
                </label>
                <input
                  name="course"
                  required
                  placeholder="Contoh: Praktikum Pemrograman Web"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Prioritas
                  </label>
                  <select
                    name="priority"
                    defaultValue="Medium"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Tenggat Waktu
                  </label>
                  <input
                    type="date"
                    name="dueDate"
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 cursor-pointer"
                >
                  {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Simpan Tugas</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Edit Task */}
      {editingTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl animate-scale-in">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Edit Tugas</h2>
              <button
                onClick={() => setEditingTask(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form action={handleUpdate} className="space-y-4">
              <input type="hidden" name="id" value={editingTask.id} />

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Judul Tugas
                </label>
                <input
                  name="title"
                  required
                  defaultValue={editingTask.title}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Mata Kuliah
                </label>
                <input
                  name="course"
                  required
                  defaultValue={editingTask.course}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Prioritas
                  </label>
                  <select
                    name="priority"
                    defaultValue={editingTask.priority}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Tenggat Waktu
                  </label>
                  <input
                    type="date"
                    name="dueDate"
                    required
                    defaultValue={formatDateInput(editingTask.dueDate)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingTask(null)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 cursor-pointer"
                >
                  {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
