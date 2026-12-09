import { getTasks, type TaskItem } from "./actions";
import TaskDashboard from "@/components/TaskDashboard";

export const instant = false;

type HomePageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const query = params?.q ?? "";

  let tasks: TaskItem[] = [];
  let dbError: string | null = null;

  try {
    tasks = await getTasks(query);
  } catch (err) {
    dbError =
      err instanceof Error ? err.message : "Gagal terhubung ke database.";
  }

  return (
    <main className="min-h-screen">
      <TaskDashboard
        initialTasks={tasks}
        initialQuery={query}
        dbError={dbError}
      />
    </main>
  );
}
