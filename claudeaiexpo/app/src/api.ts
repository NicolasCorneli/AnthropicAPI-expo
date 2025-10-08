import axios from 'axios';
import { API_URL } from "@env";

export const sendMessage = async (messages: any) => {
  try {
    const response = await axios.post(`${API_URL}/api/claude/chat`, { messages });
    return response.data.message;
  } catch (error) {
    console.error('Erro ao se comunicar com o backend:', error);
    throw new Error('Erro ao enviar mensagem');
  }
};
