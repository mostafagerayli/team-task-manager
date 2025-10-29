import { useQuery } from "@tanstack/react-query";
import supabase from "../api/supabaseClient";

export const useTasks = (projectId) => {
  return useQuery({
    queryKey: ["tasks" , projectId], // کلید کش
    queryFn:() => getTask(projectId),
    enabled: !!projectId,
  });
};

async function getTask(projectId) {
  const { data, error } = await supabase.from("tasks").select("*").eq('project_id' , projectId);

  if (error) throw error;
  return data

}
