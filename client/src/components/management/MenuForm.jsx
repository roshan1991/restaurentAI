import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';

const MenuForm = ({ onMenuItemAdded }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const newMenuItem = {
      name,
      description,
      price: parseFloat(price),
      category,
    };

    fetch('/api/menuItems', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newMenuItem),
    })
      .then(response => response.json())
      .then(data => {
        // Clear the form
        setName('');
        setDescription('');
        setPrice('');
        setCategory('');
        // Notify the parent component that a new item has been added
        if (onMenuItemAdded) {
          onMenuItemAdded(data);
        }
      })
      .catch(error => console.error('Error adding menu item:', error));
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>Add New Menu Item</Typography>
      <TextField
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
        required
        margin="normal"
      />
      <TextField
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Price"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        fullWidth
        required
        margin="normal"
      />
      <TextField
        label="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        fullWidth
        required
        margin="normal"
      />
      <Button type="submit" variant="contained" color="primary">
        Add Item
      </Button>
    </Box>
  );
};

export default MenuForm;
