import React from 'react';
import { useState, useEffect } from 'react';

function CreateUserForm({ onClose, onUserCreated }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    location: '',
    gender: '',
    age: '',
    avatar: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('https://6874ce63dd06792b9c954fc7.mockapi.io/api/v1/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const user = await res.json();
    setLoading(false);
    onUserCreated(user);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Create User</h3>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required /><br />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br />
      <input name="location" placeholder="Location" value={form.location} onChange={handleChange} /><br />
      <input name="gender" placeholder="Gender" value={form.gender} onChange={handleChange} /><br />
      <input name="age" placeholder="Age" value={form.age} onChange={handleChange} /><br />
      <input name="avatar" placeholder="Avatar URL" value={form.avatar} onChange={handleChange} /><br />
      <button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create'}</button>
      <button type="button" onClick={onClose} style={{ marginLeft: 8 }}>Cancel</button>
    </form>
  );
}

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('name'); 
    const [page, setPage] = useState(1);
    const [selectedUser, setSelectedUser] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const USERS_PER_PAGE = 10;

    useEffect(() => {
        fetch('https://6874ce63dd06792b9c954fc7.mockapi.io/api/v1/users')
            .then(response => response.json())
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching users:', error);
                setLoading(false);
            });
    }, []);

    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(search.toLowerCase()) || 
        (user.email && user.email.toLowerCase().includes(search.toLowerCase()))
    ).sort((a, b) => {
        if (sortBy === 'name') {
            return a.name.localeCompare(b.name);
        }
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
    const displayedUsers = filteredUsers.slice((page - 1) * USERS_PER_PAGE, page * USERS_PER_PAGE);

    const handleRowClick = (user) => {
        setSelectedUser(user);
        setShowModal(true);
    };

    if (loading) {
        return <h2>Loading...</h2>;
    }

  return (
    <>
    <div>
        <h2 className='font-bold text-2xl m-5'>Users List</h2>

        <div className='flex justify-center m-4'>
        <input
  type="text"
  placeholder="Search"
  value={search}
  onChange={e => { setSearch(e.target.value); setPage(1); }}
  style={{ marginRight: '1rem', borderRadius: '2rem', padding: '0.5rem', width: '200px',color: 'black' }}
/>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ marginRight: '1rem', borderRadius: '0.5rem', padding: '0.5rem', width: '200px', color: 'black' }}>
            <option value="name">Sort by Name</option>
            <option value="createdAt">Sort by Creation Date</option>
        </select>

        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
                <tr>
                    <th>Avatar</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Created At (UTC)</th>
                </tr>
            </thead>
            <tbody>
              {displayedUsers.map(user => (
                <tr key={user.id} onClick={() => handleRowClick(user)} style={{ cursor: 'pointer' }}>
                  <td>
                    {user.avatar && user.avatar.trim() !== "" ? (
                      <img src={user.avatar} alt={user.name} style={{ width: 50, height: 50, borderRadius: '50%' }} />
                    ) : (
                      'No Avatar'
                    )}
                  </td>
                  <td>{user.name || '-'}</td>
                  <td>{user.email || '-'}</td>
                  <td>{user.createdAt ? new Date(user.createdAt).toLocaleString('en-GB', { timeZone: 'UTC' }) : '-'}</td>
                </tr>
              ))}
            </tbody>

        </table>
        <div style={{ marginTop: '1rem' }}>
            <button onClick={() => setPage(p => Math.max(p - 1, 1))} disabled={page === 1}>Previous</button>
            <span style={{ margin: '0 1rem' }}>Page {page} of {totalPages}</span>
            <button onClick={() => setPage(p => Math.min(p + 1, totalPages))} disabled={page === totalPages}>Next</button>
        </div>
        
        <button onClick={() => { setSelectedUser(null); setShowModal(true); }} style={{ marginTop: '1rem' }}>
        Create User
        </button>
    </div>
    {showModal && (
  <div style={{
    position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
    background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'
  }}>
    <div style={{ background: '#fff', color: '#222', padding: 24, borderRadius: 8, minWidth: 300 }}>
      {selectedUser ? (
        <>
          <h3>User Details</h3>
          <p><strong>Name:</strong> {selectedUser.name || '-'}</p>
          <p><strong>Email:</strong> {selectedUser.email || '-'}</p>
          <p><strong>Location:</strong> {selectedUser.location || '-'}</p>
          <p><strong>Gender:</strong> {selectedUser.gender || '-'}</p>
          <p><strong>Age:</strong> {selectedUser.age || '-'}</p>
          <p><strong>Created At:</strong> {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleString('en-GB', { timeZone: 'UTC' }) : '-'}</p>
          {selectedUser.avatar && selectedUser.avatar.trim() !== "" ? (
            <img src={selectedUser.avatar} alt={selectedUser.name} style={{ width: 80, height: 80, borderRadius: '50%' }} />
          ) : (
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No Avatar</div>
          )}
        </>
      ) : (
        <CreateUserForm onClose={() => setShowModal(false)} onUserCreated={user => {
          setUsers([user, ...users]);
          setShowModal(false);
        }} />
      )}
      <div style={{ marginTop: 20  }}>
        <button onClick={() => setShowModal(false)}>Close</button>
      </div>
    </div>
  </div>
)}
    </>
  )
}
export default Users;