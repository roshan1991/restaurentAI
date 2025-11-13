import React, { useState, useEffect } from 'react';
import { View, SectionList, RefreshControl } from 'react-native';
import { Text, Card, Title, Paragraph, Button, Modal, Portal, Provider, RadioButton } from 'react-native-paper';

export default function OrdersScreen() {
  const [menuItems, setMenuItems] = useState([]);
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);

  const fetchMenuItems = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3000/menuItems');
      const data = await response.json();
      const groupedMenu = data.reduce((acc, item) => {
        const category = acc.find(c => c.title === item.category);
        if (category) {
          category.data.push(item);
        } else {
          acc.push({ title: item.category, data: [item] });
        }
        return acc;
      }, []);
      setMenuItems(groupedMenu);
    } catch (error) {
      console.error('Error fetching menu items:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTables = async () => {
    try {
      const response = await fetch('http://localhost:3000/tables');
      const data = await response.json();
      setTables(data);
    } catch (error) {
      console.error('Error fetching tables:', error);
    }
  };

  useEffect(() => {
    fetchMenuItems();
    fetchTables();
  }, []);

  const openModal = (menuItem) => {
    setSelectedMenuItem(menuItem);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedMenuItem(null);
    setSelectedTable(null);
  };

  const handleAddToOrder = async () => {
    if (!selectedMenuItem || !selectedTable) return;

    try {
      // First, check if there's an open order for the selected table
      let response = await fetch(`http://localhost:3000/orders/table/${selectedTable._id}`);
      let order = await response.json();

      // If no open order exists, create a new one
      if (!order) {
        response = await fetch('http://localhost:3000/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            table: selectedTable._id,
            server: '60d5ec49a0b3b4a2e8e0e3e8', // Hardcoded for now
            items: [{ menuItem: selectedMenuItem._id }],
            status: 'open',
            orderType: 'dine-in',
          }),
        });
        order = await response.json();
      } else {
        // If an open order exists, add the item to it
        response = await fetch(`http://localhost:3000/orders/${order._id}/items`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ item: { menuItem: selectedMenuItem._id } }),
        });
        order = await response.json();
      }

      console.log('Order updated:', order);
    } catch (error) {
      console.error('Error adding to order:', error);
    } finally {
      closeModal();
    }
  };

  const renderMenuItem = ({ item }) => (
    <Card style={{ margin: 10 }}>
      <Card.Content>
        <Title>{item.name}</Title>
        <Paragraph>${item.price.toFixed(2)}</Paragraph>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => openModal(item)}>Add to Order</Button>
      </Card.Actions>
    </Card>
  );

  return (
    <Provider>
      <View style={{ flex: 1 }}>
        <Portal>
          <Modal visible={modalVisible} onDismiss={closeModal} contentContainerStyle={{ backgroundColor: 'white', padding: 20, margin: 20 }}>
            <Title>Add {selectedMenuItem?.name} to Order</Title>
            <RadioButton.Group onValueChange={(value) => setSelectedTable(tables.find(t => t._id === value))} value={selectedTable?._id}>
              {tables.map(table => (
                <RadioButton.Item key={table._id} label={`Table ${table.tableNumber}`} value={table._id} />
              ))}
            </RadioButton.Group>
            <Button onPress={handleAddToOrder} style={{ marginTop: 10 }}>
              Add
            </Button>
          </Modal>
        </Portal>
        <SectionList
          sections={menuItems}
          renderItem={renderMenuItem}
          keyExtractor={(item) => item._id}
          renderSectionHeader={({ section: { title } }) => (
            <Text variant="headlineMedium" style={{ marginLeft: 10, marginTop: 10 }}>
              {title}
            </Text>
          )}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchMenuItems} />
          }
        />
      </View>
    </Provider>
  );
}
