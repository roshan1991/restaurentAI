import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Select, MenuItem, InputLabel, FormControl } from '@mui/material';

const TableForm = ({ onTableAdded }) => {
  const [tableNumber, setTableNumber] = useState('');
  const [status, setStatus] = useState('available');

  const handleSubmit = (event) => {
    event.preventDefault();
    const newTable = {
      tableNumber: parseInt(tableNumber),
      status,
    };

    fetch('/api/tables', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newTable),
    })
      .then(response => response.json())
      .then(data => {
        // Clear the form
        setTableNumber('');
        setStatus('available');
        // Notify the parent component that a new item has been added
        if (onTableAdded) {
          onTableAdded(data);
        }
      })
      .catch(error => console.error('Error adding table:', error));
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>Add New Table</Typography>
      <TextField
        label="Table Number"
        type="number"
        value={tableNumber}
        onChange={(e) => setTableNumber(e.target.value)}
        fullWidth
        required
        margin="normal"
      />
      <FormControl fullWidth margin="normal">
        <InputLabel>Status</InputLabel>
        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <MenuItem value="available">Available</MenuItem>
          <MenuItem value="occupied">Occupied</MenuItem>
          <MenuItem value="reserved">Reserved</MenuItem>
        </Select>
      </FormControl>
      <Button type="submit" variant="contained" color="primary">
        Add Table
      </Button>
    </Box>
  );
};

export default TableForm;
