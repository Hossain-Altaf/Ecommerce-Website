import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { fetchUsers, updateUserRole } from "../../api/services/adminService";
import Loader from "../../components/Loader";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = () => {
    fetchUsers().then(setUsers).finally(() => setLoading(false));
  };

  useEffect(loadUsers, []);

  const handleRoleToggle = async (user) => {
    const newRole = user.role === "admin" ? "customer" : "admin";
    try {
      await updateUserRole(user._id, { role: newRole });
      toast.success(`${user.name} is now ${newRole}`);
      loadUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  const handleActiveToggle = async (user) => {
    try {
      await updateUserRole(user._id, { isActive: !user.isActive });
      toast.success(`${user.name} ${user.isActive ? "deactivated" : "activated"}`);
      loadUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="admin-user-list">
      <h1>Users</h1>
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Role</th><th>Active</th><th></th></tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.isActive ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => handleRoleToggle(u)}>
                  Make {u.role === "admin" ? "Customer" : "Admin"}
                </button>
                <button onClick={() => handleActiveToggle(u)}>
                  {u.isActive ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
