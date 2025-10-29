import React, { useState } from "react";
import { useTasks } from "../../hooks/useTasks";
import { useAddTask } from "../../hooks/useAddTask";
import { useDeleteTask } from "../../hooks/useDeleteTask";
import { useUpdateTask } from "../../hooks/useUpdateTask";

export default function TaskBoard({ selectedProjectId }) {
  const [showModal, setShowModal] = useState(false);
  const addTask = useAddTask();
  const deleteTask = useDeleteTask();
  const { data: tasks, isLoading, error } = useTasks(selectedProjectId);
  const updateTask = useUpdateTask(selectedProjectId);

  const [editingTask, setEditingTask] = useState(null);

  const statuses = ["todo", "doing", "done"];

  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newTask = Object.fromEntries(formData.entries());
    newTask.projectId = parseInt(newTask.projectId); // Supabase int8

    // console.log(newTask);

    if (editingTask) {
      updateTask.mutate({ taskId: editingTask.id, newData: newTask });
    } else {
      addTask.mutate(newTask);
    }
    setEditingTask(null);
    setShowModal(false);
  };

  if (!selectedProjectId) return <div>Please select a project</div>;
  if (isLoading) return <div>Loading tasks...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>
        Tasks for Project {selectedProjectId}
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
        }}
      >
        {statuses.map((status) => (
          <div
            key={status}
            style={{
              background: "#f7f7f7",
              borderRadius: "8px",
              padding: "16px",
              minHeight: "400px",
            }}
          >
            <h2 style={{ textTransform: "capitalize" }}>{status}</h2>

            {tasks
              .filter((task) => task.status === status)
              .map((task) => (
                <div
                  key={task.id}
                  style={{
                    background: "white",
                    borderRadius: "6px",
                    padding: "10px",
                    marginBottom: "10px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                  }}
                >
                  <h3 style={{ fontSize: "16px", fontWeight: "bold" }}>
                    {task.title}
                  </h3>
                  <p style={{ fontSize: "13px", color: "#555" }}>
                    {task.description}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: "10px",
                    }}
                  >
                    <button
                      style={{
                        backgroundColor: "#007bff",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        padding: "5px 8px",
                        cursor: "pointer",
                        fontSize: "12px",
                      }}
                      onClick={() => {
                        setEditingTask(task);
                        setShowModal(true);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      style={{
                        backgroundColor: "#dc3545",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        padding: "5px 8px",
                        cursor: "pointer",
                        fontSize: "12px",
                      }}
                      onClick={() => deleteTask.mutate(task.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

            {status === "todo" && (
              <button
                onClick={() => setShowModal(true)}
                style={{
                  width: "100%",
                  marginTop: "10px",
                  padding: "8px",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                + Add Task
              </button>
            )}
          </div>
        ))}
      </div>

      {(showModal || editingTask) && (
        <form
          onSubmit={handleSave}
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
            <h2>Add New Task</h2>

            <label style={{ display: "block", marginTop: "10px" }}>
              Title:
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter task title"
              defaultValue={editingTask ? editingTask.title : ""}
              required
              style={{
                width: "100%",
                padding: "8px",
                marginTop: "4px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />

            <label style={{ display: "block", marginTop: "10px" }}>
              Description:
            </label>
            <textarea
              name="description"
              placeholder="Task details..."
              rows="3"
              defaultValue={editingTask ? editingTask.description : ""}
              style={{
                width: "100%",
                padding: "8px",
                marginTop: "4px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />

            <label style={{ display: "block", marginTop: "10px" }}>
              Status:
            </label>
            <select
              name="status"
              defaultValue={editingTask ? editingTask.status : "todo"}
              style={{
                width: "100%",
                padding: "8px",
                marginTop: "4px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            >
              <option value="todo">To Do</option>
              <option value="doing">Doing</option>
              <option value="done">Done</option>
            </select>

            <input type="hidden" name="projectId" value={selectedProjectId} />

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: "20px",
              }}
            >
              <button
                type="button"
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
                type="submit"
                style={{
                  padding: "8px 12px",
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                {editingTask ? "Edite" : "Save"}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
