import React, { useState, useEffect } from 'react';
import { List, ListItem, ListItemText, Typography } from '@mui/material';

const MenuList = () => {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    fetch('/api/menuItems')
      .then(response => response.json())
      .then(data => setMenuItems(data))
      .catch(error => console.error('Error fetching menu items:', error));
  }, []);

  return (
    <div>
      <Typography variant="h4" gutterBottom>Menu</Typography>
      <List>
        {menuItems.map(item => (
          <ListItem key={item._id}>
            <ListItemText
              primary={item.name}
              secondary={`$${item.price.toFixed(2)} - ${item.category}`}
            />
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default MenuList;
