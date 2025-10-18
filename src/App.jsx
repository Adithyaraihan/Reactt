import { useState } from "react";
import Navbar from "./components/navbar";
import "./index.css";

function App() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [form, setForm] = useState({ nama: "", nim: "", jurusan: "" });
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      const updated = [...mahasiswa];
      updated[editIndex] = form;
      setMahasiswa(updated);
      setEditIndex(null);
    } else {
      setMahasiswa([...mahasiswa, form]);
    }
    setForm({ nama: "", nim: "", jurusan: "" });
  };

  const handleEdit = (index) => {
    setForm(mahasiswa[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setMahasiswa(mahasiswa.filter((_, i) => i !== index));
  };

  return (
    <>
      <Navbar />
      <div className="main-container">
        <h2>Data Mahasiswa</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nama"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="NIM"
            value={form.nim}
            onChange={(e) => setForm({ ...form, nim: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Jurusan"
            value={form.jurusan}
            onChange={(e) => setForm({ ...form, jurusan: e.target.value })}
            required
          />
          <button type="submit">
            {editIndex !== null ? "Update Data" : "Tambah Data"}
          </button>
        </form>

        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>NIM</th>
              <th>Jurusan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {mahasiswa.length > 0 ? (
              mahasiswa.map((mhs, index) => (
                <tr key={index}>
                  <td>{mhs.nama}</td>
                  <td>{mhs.nim}</td>
                  <td>{mhs.jurusan}</td>
                  <td>
                    <button
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(index)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(index)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", color: "#888" }}>
                  Belum ada data mahasiswa
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
