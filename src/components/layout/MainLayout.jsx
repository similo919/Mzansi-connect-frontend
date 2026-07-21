import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div>
      <nav>
        {/* Your Navbar code goes here */}
        <h1>Mzansi Connect</h1>
      </nav>
      
      <main>
        {/* This Outlet is where your Dashboard, Admin, etc., will load */}
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;