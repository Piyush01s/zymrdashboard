import React from 'react';
import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { PieChart, Pie, Cell, Legend } from 'recharts';


function Dashboard() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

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
    if (loading) {
        return <h2>Loading...</h2>;
    }

    const today = new Date();
    const days = Array.from({ length: 30 }, (_, i) => {
        const d = new Date(today);
        d.setUTCDate(today.getUTCDate() - (29 - i));
        return d.toISOString().slice(0, 10); 
    });

    const usersPerDay = days.map(date => ({
        date: date.slice(5),
        count: users.filter(u => u.createdAt && u.createdAt.slice(0, 10) === date).length,
    }));



    const sortedUsers = [...users]
    .filter(u => u.createdAt)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const recentUsers = sortedUsers.slice(0, 5);

    const avatarData = [
        { name: 'with Avatar', value: users.filter(u => u.avatar.trim() !== "").length },
        { name: 'without Avatar', value: users.filter(u => u.avatar.trim() === "").length },
    ];
    const COLORS = ['#0088FE', '#FF8042'];

  return (
    <>
<div className='grid grid-cols-1 md:grid-cols-3 gap-4  '>
    <div className="rounded shadow  p-6">
        <h2 className='font-bold text-2xl '>Total Users  </h2>
        <span style={{ fontSize: '6rem', fontWeight: 'bold' }}>{users.length}</span>
    </div>
    
    <div className="rounded shadow p-6">
        <h2 className='font-bold text-2xl'>Avatar Distribution</h2>
        <div className='flex justify-center'>
        <PieChart width={400} height={300}>
            <Pie    
                data={avatarData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                cx="50%"
                cy="50%"
                label={({ value }) => `${(value)}`}
                labelLine={false}
                >
                {avatarData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
            <Legend />
                </PieChart>
        </div>
    </div>
    <div className="rounded shadow p-6">
        <h2 className='font-bold text-2xl'>Recently Joined Users</h2>
        <ul className='text-left text-sm leading-8 mt-8 ml-4'>
            {recentUsers.map(user => (
                <li key={user.id}> {user.name} ({new Date(user.createdAt).toLocaleString('en-GB', { timeZone: 'UTC' })})</li>
            ))}
        </ul>
    </div>

</div>

    <div style={{ width: '100%', maxWidth: 5000, margin: '2rem 0' }}>
                <h2 className='font-bold text-2xl m-2'>Users Created Per Day (Last 30 Days)</h2>
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={usersPerDay}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" interval={0} angle={-50} textAnchor='end' tick={{fontSize:10}} />
                        <YAxis allowDecimals={false} />
                        <Tooltip/>
                        <Bar dataKey="count" fill="#8884d8" />
                    </BarChart>
                </ResponsiveContainer>
    </div>
    </>
    
  )
}

export default Dashboard;