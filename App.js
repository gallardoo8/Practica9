import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [telefono, setTelefono] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');

  // Función para validar el formato del correo
  const validarCorreo = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Función para validar formato de fecha (DD/MM/AAAA)
  const validarFecha = (fecha) => {
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;
    return regex.test(fecha);
  };

  // Función para validar que la contraseña tenga al menos 6 caracteres
  const validarPassword = (pass) => {
    return pass.length >= 6;
  };

  // Función principal de registro
  const handleRegistro = () => {
    // Validar campos vacíos
    if (!nombre.trim()) {
      Alert.alert('Error', 'Por favor ingresa tu nombre');
      return;
    }

    if (!apellido.trim()) {
      Alert.alert('Error', 'Por favor ingresa tu apellido');
      return;
    }

    if (!correo.trim()) {
      Alert.alert('Error', 'Por favor ingresa tu correo electrónico');
      return;
    }

    // Validar formato de correo
    if (!validarCorreo(correo)) {
      Alert.alert('Error', 'Por favor ingresa un correo electrónico válido');
      return;
    }

    if (!fechaNacimiento.trim()) {
      Alert.alert('Error', 'Por favor ingresa tu fecha de nacimiento');
      return;
    }

    // Validar formato de fecha
    if (!validarFecha(fechaNacimiento)) {
      Alert.alert('Error', 'Por favor ingresa una fecha válida (DD/MM/AAAA)');
      return;
    }

    if (!telefono.trim()) {
      Alert.alert('Error', 'Por favor ingresa tu número de teléfono');
      return;
    }

    if (!password.trim()) {
      Alert.alert('Error', 'Por favor ingresa una contraseña');
      return;
    }

    // Validar longitud de contraseña
    if (!validarPassword(password)) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (!confirmarPassword.trim()) {
      Alert.alert('Error', 'Por favor confirma tu contraseña');
      return;
    }

    // Validar que las contraseñas coincidan
    if (password !== confirmarPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return;
    }

    // Si todas las validaciones pasan, mostrar éxito
    Alert.alert(
      '¡Registro Exitoso!',
      `Bienvenido ${nombre} ${apellido}. Tu cuenta ha sido creada exitosamente.`,
      [
        {
          text: 'Aceptar',
          onPress: () => limpiarFormulario()
        }
      ]
    );
  };

  // Función para limpiar el formulario
  const limpiarFormulario = () => {
    setNombre('');
    setApellido('');
    setCorreo('');
    setFechaNacimiento('');
    setTelefono('');
    setPassword('');
    setConfirmarPassword('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Crear Cuenta</Text>
          <Text style={styles.subtitle}>Completa el formulario para registrarte</Text>
        </View>

        <View style={styles.formContainer}>
          {/* Campo Nombre */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nombre *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ingresa tu nombre"
              placeholderTextColor="#999"
              value={nombre}
              onChangeText={setNombre}
              autoCapitalize="words"
            />
          </View>

          {/* Campo Apellido */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Apellido *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ingresa tu apellido"
              placeholderTextColor="#999"
              value={apellido}
              onChangeText={setApellido}
              autoCapitalize="words"
            />
          </View>

          {/* Campo Correo */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Correo Electrónico *</Text>
            <TextInput
              style={styles.input}
              placeholder="ejemplo@correo.com"
              placeholderTextColor="#999"
              value={correo}
              onChangeText={setCorreo}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Campo Fecha de Nacimiento */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Fecha de Nacimiento *</Text>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/AAAA"
              placeholderTextColor="#999"
              value={fechaNacimiento}
              onChangeText={setFechaNacimiento}
              keyboardType="numeric"
              maxLength={10}
            />
          </View>

          {/* Campo Teléfono */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Teléfono *</Text>
            <TextInput
              style={styles.input}
              placeholder="10 dígitos"
              placeholderTextColor="#999"
              value={telefono}
              onChangeText={setTelefono}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          {/* Campo Contraseña */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Contraseña *</Text>
            <TextInput
              style={styles.input}
              placeholder="Mínimo 6 caracteres"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          {/* Campo Confirmar Contraseña */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirmar Contraseña *</Text>
            <TextInput
              style={styles.input}
              placeholder="Repite tu contraseña"
              placeholderTextColor="#999"
              value={confirmarPassword}
              onChangeText={setConfirmarPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          {/* Botón con componente Button */}
          <View style={styles.buttonContainer}>
            <Button
              title="Registrar"
              onPress={handleRegistro}
              color="#4CAF50"
            />
          </View>

          {/* Botón alternativo con TouchableOpacity */}
          <TouchableOpacity
            style={styles.touchableButton}
            onPress={limpiarFormulario}
            activeOpacity={0.7}
          >
            <Text style={styles.touchableButtonText}>Limpiar Formulario</Text>
          </TouchableOpacity>

          {/* Texto informativo */}
          <Text style={styles.infoText}>* Campos obligatorios</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#b8b8b8',
  },
  formContainer: {
    backgroundColor: '#16213e',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#ffffff',
    borderWidth: 1,
    borderColor: '#1a4d7a',
  },
  buttonContainer: {
    marginTop: 10,
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
  },
  touchableButton: {
    backgroundColor: '#e94560',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  touchableButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  infoText: {
    fontSize: 12,
    color: '#b8b8b8',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
