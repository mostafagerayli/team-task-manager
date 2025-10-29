import { useMutation, useQueryClient } from "@tanstack/react-query";
import supabase from "../api/supabaseClient";

export const useDeleteTask = (projectId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks", projectId]);
    },
  });
};

async function deleteTask(taskId) {
  const { data, error } = await supabase

    .from("tasks")
    .delete()
    .eq("id", taskId);
  if (error) throw error;
  return data;
}
