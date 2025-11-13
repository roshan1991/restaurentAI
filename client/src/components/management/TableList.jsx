import React, { useState, useEffect } from 'react';
import { List, ListItem, ListItemText, Typography } from '@mui/material';

const TableList = () => {
  const [tables, setTables] = useState([]);

  useEffect(() => {
    fetch('/api/tables')
      .then(response => response.json())
      .then(data => setTables(data))
      .catch(error => console.error('Error fetching tables:', error));
  }, []);

  return (
    <div>
      <Typography variant="h4" gutterBottom>Tables</Typography>
      <List>
        {tables.map(table => (
          <ListItem key={table._id}>
            <ListItemText
              primary={`Table ${table.tableNumber}`}
              secondary={`Status: ${table.status}`}
            />
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default TableList;
