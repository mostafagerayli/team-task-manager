import { useMutation, useQueryClient } from "@tanstack/react-query";
import supabase from "../api/supabaseClient";

export const useAddTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks"]);
    },
  });
};

async function createTask(newTask) {
const { data, error } = await supabase
        .from("tasks")
        .insert([{
          title: newTask.title,
          description: newTask.description,
          status: newTask.status || "todo",
          project_id: Number(newTask.projectId),
        }]);
      if (error) throw error;      
      return data;
}
