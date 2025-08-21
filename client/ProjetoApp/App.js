import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState('Média');

  const API_URL = 'http://192.168.70.21:3001/tarefas'; // Substitua pelo IP local do seu servidor

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error('Erro ao buscar tarefas:', error);
    }
  };

  const addTask = async () => {
    if (taskText.trim() === '') return;
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto: taskText, prioridade: priority })
      });
      const newTask = await res.json();
      setTasks([newTask, ...tasks]);
      setTaskText('');
    } catch (error) {
      console.error('Erro ao adicionar tarefa:', error);
    }
  };

  const removeTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error('Erro ao remover tarefa:', error);
    }
  };

  const renderPriorityIcon = (priority) => {
    switch (priority) {
      case 'Alta':
        return <FontAwesome name="exclamation-circle" size={24} color="red" />;
      case 'Média':
        return <FontAwesome name="exclamation-triangle" size={24} color="orange" />;
      case 'Baixa':
        return <FontAwesome name="check-circle" size={24} color="green" />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tarefas com Prioridade</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua tarefa..."
        value={taskText}
        onChangeText={setTaskText}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => setPriority('Alta')}>
          <Text style={styles.buttonText}>Alta</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setPriority('Média')}>
          <Text style={styles.buttonText}>Média</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setPriority('Baixa')}>
          <Text style={styles.buttonText}>Baixa</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.addButton} onPress={addTask}> 
        <Text style={styles.addButtonText}>Adicionar Tarefa</Text>
      </TouchableOpacity>
      <FlatList
        data={tasks}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            {renderPriorityIcon(item.prioridade)}
            <Text style={styles.taskText}>{item.texto} ({item.prioridade})</Text>
            <TouchableOpacity onPress={() => removeTask(item.id)}>
              <FontAwesome name="trash" size={24} color="gray" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  taskText: {
    flex: 1,
    marginLeft: 10,
  },
});
