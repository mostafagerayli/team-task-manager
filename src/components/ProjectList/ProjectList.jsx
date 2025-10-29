import React, { useState } from "react";
import { useProjects } from "../../hooks/useProjects";
import { useAddProject } from "../../hooks/useAddProject";
import TaskBoard from "../TaskBoard/TaskBoard";

export default function ProjectList() {
  const { data: projects, isLoading, error } = useProjects();
  const addProject = useAddProject();

  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // console.log(selectedProjectId);
  

  // 🔹 State برای کنترل مدال
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const handleSave = () => {
    if (!name) return alert("Please enter a project name");

    addProject.mutate(
      { name, created_at: date || new Date().toISOString() }, // 👈 ارسال دو مقدار
      {
        onSuccess: () => {
          setShowModal(false);
          setName("");
          setDate("");
        },
      }
    );
  };

  return (
    <div>
      {/* دکمه اصلی */}
      <button
        onClick={() => setShowModal(true)}
        style={{
          padding: "10px 14px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Add Project
      </button>

      {/* مدال */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              width: "90%",
              maxWidth: "400px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            }}
          >
            <h2>Add New Project</h2>

            <label style={{ display: "block", marginTop: "10px" }}>
              Project Name:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "100%",
                padding: "8px",
                marginTop: "4px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />

            <label style={{ display: "block", marginTop: "10px" }}>
              Created Date:
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{
                width: "100%",
                padding: "8px",
                marginTop: "4px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: "20px",
              }}
            >
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: "8px 12px",
                  marginRight: "10px",
                  background: "#ccc",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                style={{
                  padding: "8px 12px",
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* لیست پروژه‌ها */}
  <div style={{ padding: "20px" }}>
    <h1>Projects</h1>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "16px",
      }}
    >
      {projects?.map((project) => (
        <div
          key={project.id}
          onClick={() => setSelectedProjectId(project.id)} // 👈 کلیک برای انتخاب پروژه
          style={{
            padding: "16px",
            backgroundColor: selectedProjectId === project.id ? "#e0f7ff" : "white",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            cursor: "pointer",
            transition: "background 0.2s",
          }}
        >
          <h2 style={{ fontSize: "20px", fontWeight: "bold" }}>{project.name}</h2>
          <p style={{ fontSize: "14px", color: "#555" }}>
            Created at: {new Date(project.created_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>

    {/* TaskBoard فقط برای پروژه انتخاب شده */}
    {selectedProjectId && <TaskBoard selectedProjectId={selectedProjectId} />}
  </div>
</div>
  );
}
