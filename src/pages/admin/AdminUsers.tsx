import { useState, useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Edit2, Trash2, Plus, Search, UserCheck, UserX } from 'lucide-react';
import { api } from '../../services/api';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      // Note: You'll need to add this endpoint to your API
      const response = await fetch('http://localhost:5000/api/users', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setUsers(data.data.users || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await fetch(`http://localhost:5000/api/users/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      fetchUsers();
    } catch (err: any) {
      alert('Failed to delete user: ' + err.message);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = !roleFilter || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'SUPER_ADMIN': return 'bg-purple-50 text-purple-600';
      case 'ADMIN': return 'bg-blue-50 text-blue-600';
      case 'MANAGER': return 'bg-indigo-50 text-indigo-600';
      case 'STAFF': return 'bg-cyan-50 text-cyan-600';
      case 'GUEST': return 'bg-emerald-50 text-emerald-600';
      default: return 'bg-stone-50 text-stone-600';
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="User Management">
        <div className="flex items-center justify-center h-64">
          <p className="text-sm font-montserrat text-stone-400">Loading users...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="User Management">
        <div className="bg-red-50 border border-red-200 p-4">
          <p className="text-sm font-montserrat text-red-600">{error}</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="User Management">
      <div className="bg-white border border-stone-200 shadow-sm">
        {/* Toolbar */}
        <div className="p-6 border-b border-stone-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input 
                type="text" 
                placeholder="Search users..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-stone-200 text-xs font-montserrat outline-none focus:border-stone-900 transition-colors"
              />
            </div>
            <select 
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-4 py-2 border border-stone-200 text-[10px] font-montserrat tracking-widest uppercase hover:bg-stone-50 transition-all"
            >
              <option value="">All Roles</option>
              <option value="SUPER_ADMIN">Super Admin</option>
              <option value="ADMIN">Admin</option>
              <option value="MANAGER">Manager</option>
              <option value="STAFF">Staff</option>
              <option value="GUEST">Guest</option>
            </select>
          </div>
          
          <button className="bg-stone-900 text-white px-6 py-2.5 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 transition-all">
            <Plus size={14} />
            Add User
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">User</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Email</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Phone</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Role</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Status</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase">Joined</th>
                <th className="px-6 py-4 text-[10px] font-montserrat tracking-widest text-stone-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center">
                    <p className="text-sm font-montserrat text-stone-400">No users found</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat font-bold text-gray-900">
                        {user.firstName} {user.lastName}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat text-stone-600">{user.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-montserrat text-stone-600">{user.phone || 'N/A'}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full ${getRoleColor(user.role)}`}>
                        {user.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {user.isActive ? (
                          <UserCheck size={12} className="text-emerald-500" />
                        ) : (
                          <UserX size={12} className="text-red-500" />
                        )}
                        <span className={`text-[9px] font-montserrat font-bold uppercase px-2 py-1 rounded-full ${
                          user.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                        }`}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-[10px] font-montserrat text-stone-400 uppercase">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-stone-400 hover:text-blue-600 transition-colors" title="Edit">
                          <Edit2 size={14} />
                        </button>
                        <button 
                          onClick={() => handleDelete(user.id)}
                          className="p-2 text-stone-400 hover:text-red-600 transition-colors" 
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 border-t border-stone-100 flex items-center justify-between">
          <p className="text-[10px] font-montserrat text-stone-400 uppercase tracking-widest">
            Showing {filteredUsers.length} of {users.length} entries
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminUsers;
