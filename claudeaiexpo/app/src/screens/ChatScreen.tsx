import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  FlatList,
  Text,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import axios from 'axios';
import ChatBubble from '../components/ChatBubble';
import { API_URL } from '@env';

interface Message {
  role: 'user' | 'system';
  content: string;
}

const ChatScreen = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (input.trim() === '') return;

    const newMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/claude/chat`, {
        messages: [...messages, newMessage],
      });

      setMessages((prev) => [
        ...prev,
        { role: 'system', content: response.data.message },
      ]);
    } catch (error) {
      console.error('Erro ao enviar mensagem', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          {/* Texto de boas-vindas */}
          <View style={styles.header}>
            <Text style={styles.headerText}>🤖 Olá! Converse com o Claude abaixo:</Text>
          </View>

          {/* Campo de entrada */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder="Digite sua pergunta..."
              multiline
            />
            <Button title="Enviar" onPress={handleSendMessage} />
          </View>

          {/* Loader */}
          {loading && <ActivityIndicator size="small" color="#0000ff" style={{ margin: 10 }} />}

          {/* Lista de mensagens */}
          <FlatList
            data={messages}
            renderItem={({ item }) => (
              <ChatBubble role={item.role} content={item.content} />
            )}
            keyExtractor={(_, index) => index.toString()}
            style={styles.chat}
            contentContainerStyle={{ paddingBottom: 10 }}
          />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
  },
  header: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  chat: {
    flex: 1,
    padding: 10,
  },
});

export default ChatScreen;
