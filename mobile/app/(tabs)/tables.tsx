import React, { useState, useEffect } from 'react';
import { View, FlatList, RefreshControl } from 'react-native';
import { Card, Title, Paragraph, Button, Modal, Portal, Provider, RadioButton } from 'react-native-paper';

export default function TablesScreen() {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  const fetchTables = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3000/tables');
      const data = await response.json();
      setTables(data);
    } catch (error) {
      console.error('Error fetching tables:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);

  const openModal = (table) => {
    setSelectedTable(table);
    setNewStatus(table.status);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedTable(null);
  };

  const handleStatusChange = async () => {
    if (!selectedTable) return;

    try {
      const response = await fetch(`http://localhost:3000/tables/${selectedTable._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        fetchTables(); // Refresh the list of tables
      }
    } catch (error) {
      console.error('Error updating table status:', error);
    } finally {
      closeModal();
    }
  };

  const renderTable = ({ item }) => (
    <Card style={{ margin: 10 }}>
      <Card.Content>
        <Title>Table {item.tableNumber}</Title>
        <Paragraph>Status: {item.status}</Paragraph>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => openModal(item)}>Change Status</Button>
      </Card.Actions>
    </Card>
  );

  return (
    <Provider>
      <View style={{ flex: 1 }}>
        <Portal>
          <Modal visible={modalVisible} onDismiss={closeModal} contentContainerStyle={{ backgroundColor: 'white', padding: 20, margin: 20 }}>
            <Title>Change Status for Table {selectedTable?.tableNumber}</Title>
            <RadioButton.Group onValueChange={setNewStatus} value={newStatus}>
              <RadioButton.Item label="Available" value="available" />
              <RadioButton.Item label="Occupied" value="occupied" />
              <RadioButton.Item label="Reserved" value="reserved" />
            </RadioButton.Group>
            <Button onPress={handleStatusChange} style={{ marginTop: 10 }}>
              Save
            </Button>
          </Modal>
        </Portal>
        <FlatList
          data={tables}
          renderItem={renderTable}
          keyExtractor={(item) => item._id}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchTables} />
          }
        />
      </View>
    </Provider>
  );
}
