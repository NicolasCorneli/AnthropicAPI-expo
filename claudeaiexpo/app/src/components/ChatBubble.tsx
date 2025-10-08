import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ChatBubbleProps {
  role: 'user' | 'system';
  content: string;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ role, content }) => {
  return (
    <View style={role === 'user' ? styles.userMessage : styles.systemMessage}>
      <Text style={role === 'user' ? styles.userText : styles.systemText}>
        {content}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  userMessage: {
    backgroundColor: '#DCF8C6',
    padding: 10,
    marginBottom: 5,
    borderRadius: 10,
    alignSelf: 'flex-end',
    maxWidth: '80%',
  },
  systemMessage: {
    backgroundColor: '#ECECEC',
    padding: 10,
    marginBottom: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },
  userText: {
    color: '#000',
    fontSize: 16,
  },
  systemText: {
    color: '#000',
    fontSize: 16,
  },
});

export default ChatBubble;
