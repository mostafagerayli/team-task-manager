import { useMutation, useQueryClient } from "@tanstack/react-query";
import supabase from "../api/supabaseClient";

export const useUpdateTask = (projectId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ taskId, newData }) => editTask(taskId, newData),
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks", projectId]);
    },
  });
};

async function editTask(taskId, newData) {
const { title, description, status, projectId } = newData;

const { data, error } = await supabase
  .from("tasks")
  .update({
    title,
    description,
    status,
    project_id: projectId, // نام درست ستون
  })
  .eq("id", taskId);

  if (error) throw error;
  return data;
}
