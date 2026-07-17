import React from 'react';

function AdminManagementPage() {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <section>
        <h3>Manage Taxi Ranks</h3>
        <button>Add New Rank</button>
      </section>
      <section>
        <h3>Manage Routes</h3>
        <button>Create New Route</button>
      </section>
      <section>
        <h3>Manage Fares</h3>
        <button>Update Fares</button>
      </section>
    </div>
  );
}
export default AdminManagementPage;