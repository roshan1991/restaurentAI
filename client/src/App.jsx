import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';

import DashboardPage from './pages/DashboardPage';
import POSPage from './pages/POSPage';
import KDSPage from './pages/KDSPage';
import ManagementPage from './pages/ManagementPage';

function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Restaurant Management
          </Typography>
          <Button color="inherit" component={Link} to="/">Dashboard</Button>
          <Button color="inherit" component={Link} to="/pos">POS</Button>
          <Button color="inherit" component={Link} to="/kds">KDS</Button>
          <Button color="inherit" component={Link} to="/management">Management</Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/pos" element={<POSPage />} />
          <Route path="/kds" element={<KDSPage />} />
          <Route path="/management" element={<ManagementPage />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
