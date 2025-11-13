import React, { useState, useEffect } from 'react';
import MenuList from '../components/management/MenuList';
import MenuForm from '../components/management/MenuForm';
import TableList from '../components/management/TableList';
import TableForm from '../components/management/TableForm';
import { Typography, Grid } from '@mui/material';

const ManagementPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [tables, setTables] = useState([]);

  const fetchMenuItems = () => {
    fetch('/api/menuItems')
      .then(response => response.json())
      .then(data => setMenuItems(data))
      .catch(error => console.error('Error fetching menu items:', error));
  };

  const fetchTables = () => {
    fetch('/api/tables')
      .then(response => response.json())
      .then(data => setTables(data))
      .catch(error => console.error('Error fetching tables:', error));
  };

  useEffect(() => {
    fetchMenuItems();
    fetchTables();
  }, []);

  const handleMenuItemAdded = (newItem) => {
    setMenuItems(prevItems => [...prevItems, newItem]);
  };

  const handleTableAdded = (newTable) => {
    setTables(prevTables => [...prevTables, newTable]);
  };

  return (
    <div>
      <Typography variant="h3" gutterBottom>Management</Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <MenuList menuItems={menuItems} />
          <MenuForm onMenuItemAdded={handleMenuItemAdded} />
        </Grid>
        <Grid item xs={12} md={6}>
          <TableList tables={tables} />
          <TableForm onTableAdded={handleTableAdded} />
        </Grid>
      </Grid>
    </div>
  );
};

export default ManagementPage;
