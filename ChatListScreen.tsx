import { useRouter } from 'expo-router';
import { collection, getDocs } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../firebaseConfig';

export default function ChatListScreen() {
  const [users, setUsers] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchUsers = async () => {
      const querySnapshot = await getDocs(collection(db, 'users'));
      const allUsers = querySnapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(user => user.id !== auth.currentUser?.uid);
      setUsers(allUsers);
    };
    fetchUsers();
  }, []);

  const openChat = (userId: string) => {
    router.push(`/ChatScreen?userId=${userId}`);
  };

  const handleLogout = () => {
    auth.signOut().then(() => router.push('/LoginScreen'));

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => openChat(item.id)} style={styles.userItem}>
            <Text>{item.email}</Text>
          </TouchableOpacity>
        )}
      />
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  userItem: { padding: 15, borderWidth: 1, marginBottom: 5, borderRadius: 5 },
});
