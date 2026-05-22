import { useState, useEffect } from 'react'
import { View, Text, FlatList, StyleSheet } from 'react-native'
import { supabase } from './utils/supabase'

export default function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function getTodos() {
      try {
        const { data: todos, error } = await supabase.from('todos').select()

        if (error) {
          setError(error.message)
        } else if (todos) {
          setTodos(todos)
        }
      } catch (err) {
        setError(String(err))
      } finally {
        setLoading(false)
      }
    }

    getTodos()
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ma Liste Todo</Text>
      {loading && <Text>Chargement...</Text>}
      {error && <Text style={{ color: 'red' }}>Erreur: {error}</Text>}
      {!loading && !error && todos.length === 0 && (
        <Text>Aucun todo trouvé dans la base de données.</Text>
      )}
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Text>{item.name}</Text>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  todoItem: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
  },
})
