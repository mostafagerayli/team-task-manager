import { useMutation, useQueryClient } from "@tanstack/react-query";
import supabase from "../api/supabaseClient";

//create
export const useAddProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries(["projects"]); // وقتی عملیات موفق بود بره از کش ورداره
    },
  });
};

async function createProject (newProject) {
   
      const { data, error } = await supabase
        .from("project") // یا 'projects' اگر نام جدول جمع است
        .insert([
          {
            name: newProject.name,
            created_at: newProject.created_at || new Date().toISOString(),
          },
        ]);
      if (error) throw error;
      return data;
    
}