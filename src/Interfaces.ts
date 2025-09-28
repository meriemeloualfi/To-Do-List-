export interface ITask {
    taskName: string;
    deadline: number;
    status: "todo" | "inProgress" | "completed";
  }
  