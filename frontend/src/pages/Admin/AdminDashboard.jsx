import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    github: "",
    live: "",
    technologies: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      image: "",
      github: "",
      live: "",
      technologies: "",
    });

    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      const updatedProjects = projects.map((project) =>
        project.id === editingId
          ? {
              ...project,
              ...formData,
            }
          : project
      );

      setProjects(updatedProjects);

      alert("Project Updated Successfully!");
    } else {
      const newProject = {
        id: Date.now(),
        ...formData,
      };

      setProjects([...projects, newProject]);

      alert("Project Added Successfully!");
    }

    resetForm();
  };

  const handleEdit = (project) => {
    setEditingId(project.id);

    setFormData({
      title: project.title,
      description: project.description,
      image: project.image,
      github: project.github,
      live: project.live,
      technologies: project.technologies,
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this project?"))
      return;

    setProjects(projects.filter((project) => project.id !== id));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <section className="min-h-screen bg-[#0f172a] text-white py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-12">

          <h1 className="text-5xl font-bold text-cyan-400">
            Admin Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-xl font-semibold transition"
          >
            Logout
          </button>

        </div>
        {/* Form Card */}
        <div className="bg-[#1e293b] rounded-2xl p-10 shadow-xl">

          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="text"
              name="title"
              placeholder="Project Title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full bg-[#374151] text-white px-5 py-4 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <textarea
              name="description"
              placeholder="Description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full bg-[#374151] text-white px-5 py-4 rounded-lg outline-none resize-none focus:ring-2 focus:ring-cyan-400"
            />

            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleChange}
              className="w-full bg-[#374151] text-white px-5 py-4 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <input
              type="url"
              name="github"
              placeholder="GitHub Link"
              value={formData.github}
              onChange={handleChange}
              className="w-full bg-[#374151] text-white px-5 py-4 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <input
              type="url"
              name="live"
              placeholder="Live Demo Link"
              value={formData.live}
              onChange={handleChange}
              className="w-full bg-[#374151] text-white px-5 py-4 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <input
              type="text"
              name="technologies"
              placeholder="React, Node.js, MongoDB"
              value={formData.technologies}
              onChange={handleChange}
              className="w-full bg-[#374151] text-white px-5 py-4 rounded-lg outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <div className="flex gap-4">

              <button
                type="submit"
                className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition"
              >
                {editingId ? "Update Project" : "Add Project"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-600 hover:bg-gray-700 px-8 py-4 rounded-xl font-semibold transition"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

        </div>
        {/* Project List */}
        <div className="mt-12">

          <h2 className="text-3xl font-bold text-cyan-400 mb-6">
            All Projects
          </h2>

          {projects.length === 0 ? (

            <div className="bg-[#1e293b] rounded-xl p-8 text-center text-gray-400">
              No Projects Added Yet.
            </div>

          ) : (

            <div className="grid md:grid-cols-2 gap-6">

              {projects.map((project) => (

                <div
                  key={project.id}
                  className="bg-[#1e293b] rounded-xl p-6 shadow-lg"
                >

                  <img
                    src={
                      project.image ||
                      "https://via.placeholder.com/600x300?text=Project+Image"
                    }
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-lg mb-5"
                  />

                  <h3 className="text-2xl font-bold mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies
                      .split(",")
                      .map((tech, index) => (
                        <span
                          key={index}
                          className="bg-cyan-500 px-3 py-1 rounded-full text-sm"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                  </div>

                  <div className="flex gap-3 mb-5">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg"
                    >
                      GitHub
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg"
                    >
                      Live Demo
                    </a>

                  </div>

                  <div className="flex gap-3">

                    <button
                      onClick={() => handleEdit(project)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-lg font-semibold"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(project.id)}
                      className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-lg font-semibold"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>
    </section>
  );
}

export default AdminDashboard;