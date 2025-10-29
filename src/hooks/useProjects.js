
import { useQuery } from "@tanstack/react-query";
import supabase from "../api/supabaseClient";
//گرفتن اطلاعات از سرور
export const useProjects = () => {
  return useQuery({
    queryKey: ["projects"], // ✅ کلید کش
    queryFn: getProject
});
}

async function getProject() {
  const { data, error } = await supabase.from("project").select("*");
  if (error) throw error;
  return data;
}

