function AdminManagementPage() {
  return (
    <div style={{ padding: '40px' }}>
      <h1>Admin Management</h1>
      <section style={{ marginBottom: '30px' }}>
        <h3>User Management</h3>
        <p>View, edit, or remove registered users from the system.</p>
      </section>
      <section style={{ marginBottom: '30px' }}>
        <h3>Route Analytics</h3>
        <p>Monitor popular routes and taxi rank activity.</p>
      </section>
      <section>
        <h3>System Settings</h3>
        <p>Adjust fare calculations and platform configurations.</p>
      </section>
    </div>
  );
}
export default AdminManagementPage;