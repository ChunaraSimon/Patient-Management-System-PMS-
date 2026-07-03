import React, { useState, useEffect } from 'react';

const initialForm = {
  name: '',
  age: '',
  gender: '',
  disease: '',
  doctorassigned: '',
  admissionDate: ''
};

const STORAGE_KEY = 'pms-patients';
const FORM_KEY = 'pms-form-data';

const PMS = () => {
  const [patient, setPatient] = useState(() => {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [formData, setFormData] = useState(() => {
    if (typeof window === 'undefined') return initialForm;
    const saved = localStorage.getItem(FORM_KEY);
    return saved ? JSON.parse(saved) : initialForm;
  });
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchPatients = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/patients');
      if (!response.ok) throw new Error('Failed to fetch patients');
      const data = await response.json();
      setPatient(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patient));
  }, [patient]);

  useEffect(() => {
    localStorage.setItem(FORM_KEY, JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = { ...formData, age: Number(formData.age) };
      const url = editingId
        ? `http://localhost:3000/api/patients/${editingId}`
        : 'http://localhost:3000/api/patients';
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.text();
      if (!response.ok) throw new Error(result || (editingId ? 'Failed to update patient' : 'Failed to add patient'));

      setMessage(result || (editingId ? 'Patient updated successfully' : 'Patient added successfully'));
      setFormData(initialForm);
      setEditingId(null);
      fetchPatients();
    } catch (error) {
      setMessage(error.message);
      console.error(error);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      age: item.age,
      gender: item.gender,
      disease: item.disease,
      doctorassigned: item.doctorassigned,
      admissionDate: item.admissionDate ? item.admissionDate.split('T')[0] : ''
    });
    setEditingId(item._id);
    setMessage('');
  };

  const handleViewPatient = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/patients/${id}`);
      if (!response.ok) throw new Error('Failed to fetch patient');
      const item = await response.json();

      setFormData({
        name: item.name,
        age: item.age,
        gender: item.gender,
        disease: item.disease,
        doctorassigned: item.doctorassigned,
        admissionDate: item.admissionDate ? item.admissionDate.split('T')[0] : ''
      });
      setEditingId(item._id);
      setMessage('');
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/patients/${id}`, {
        method: 'DELETE'
      });

      const result = await response.text();
      if (!response.ok) throw new Error(result || 'Failed to delete patient');

      setMessage(result || 'Patient deleted successfully');
      fetchPatients();
    } catch (error) {
      setMessage(error.message);
      console.error(error);
    }
  };

  const filteredPatients = patient.filter((item) =>
    item.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = () => {
    if (filteredPatients.length === 1) {
      handleViewPatient(filteredPatients[0]._id);
    } else if (filteredPatients.length === 0) {
      setMessage('No patient found with that name.');
    } else {
      setMessage(`Showing ${filteredPatients.length} matching patients.`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-800">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-8 flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-slate-900">Patient Management System</h1>
          <p className="text-sm text-slate-600">Add, edit, and remove patient records with ease.</p>
        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-slate-800">
              {editingId ? 'Update Patient' : 'Add New Patient'}
            </h2>
            <form onSubmit={handleSubmit} className="grid gap-3">
              <input className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
              <input className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required />
              <input className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" type="text" name="gender" placeholder="Gender" value={formData.gender} onChange={handleChange} required />
              <input className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" type="text" name="disease" placeholder="Disease" value={formData.disease} onChange={handleChange} required />
              <input className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" type="text" name="doctorassigned" placeholder="Doctor Assigned" value={formData.doctorassigned} onChange={handleChange} required />
              <input className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" type="date" name="admissionDate" value={formData.admissionDate} onChange={handleChange} required />
              <div className="flex flex-wrap gap-3 pt-2">
                <button className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700" type="submit">
                  {editingId ? 'Update Patient' : 'Add Patient'}
                </button>
                {editingId && (
                  <button
                    className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
                    type="button"
                    onClick={() => {
                      setFormData(initialForm);
                      setEditingId(null);
                      setMessage('');
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            {message && <p className="mb-3 rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700">{message}</p>}

            <div className="mb-4 flex flex-wrap gap-2">
              <input
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                type="text"
                placeholder="Search by patient name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                className="rounded-lg bg-slate-800 px-4 py-2 font-medium text-white transition hover:bg-slate-700"
                type="button"
                onClick={handleSearch}
              >
                Search
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">No.</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Name</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Age</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Gender</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Disease</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Doctor</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Admission</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredPatients.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50">
                      <td className="px-3 py-2 font-medium text-slate-600">{patient.findIndex((p) => p._id === item._id) + 1}</td>
                      <td className="px-3 py-2">{item.name}</td>
                      <td className="px-3 py-2">{item.age}</td>
                      <td className="px-3 py-2">{item.gender}</td>
                      <td className="px-3 py-2">{item.disease}</td>
                      <td className="px-3 py-2">{item.doctorassigned}</td>
                      <td className="px-3 py-2">{item.admissionDate}</td>
                      <td className="px-3 py-2">
                        <div className="flex flex-wrap gap-2">
                          <button className="rounded-md bg-amber-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-amber-600" type="button" onClick={() => handleEdit(item)}>
                            Edit
                          </button>
                          <button className="rounded-md bg-rose-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-rose-600" type="button" onClick={() => handleDelete(item._id)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PMS;