import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    try {
      await logout();
      router.replace('/(auth)/login');
    } catch {
      Alert.alert('Logout failed', 'Please try again.');
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Profile</Text>

      {user ? (
        <>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{user.name}</Text>

          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user.email}</Text>

          {user.phone ? (
            <>
              <Text style={styles.label}>Phone</Text>
              <Text style={styles.value}>{user.phone}</Text>
            </>
          ) : null}
        </>
      ) : (
        <Text style={styles.value}>
          User details aren’t available. Sign in again to load them.
        </Text>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogout}
        disabled={loggingOut}
      >
        {loggingOut ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Log out</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F5F9FF',
  },
  heading: {
    marginBottom: 24,
    fontSize: 26,
    fontWeight: 'bold',
    color: '#243F78',
  },
  label: {
    marginTop: 16,
    fontSize: 14,
    color: '#647A9E',
  },
  value: {
    marginTop: 4,
    fontSize: 17,
    color: '#243F78',
  },
  button: {
    minHeight: 50,
    marginTop: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#527FCB',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});