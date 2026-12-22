import { create } from "zustand";

interface ChatState {
  connectedConversationId: string | null;
  setConnectedConversationId: (id: string | null) => void;
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  resetConversation: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  connectedConversationId: null,
  setConnectedConversationId: (id) => set({ connectedConversationId: id }),
  activeConversationId: null,
  setActiveConversationId: (id) => set({ activeConversationId: id }),
  resetConversation: () =>
    set({ activeConversationId: null, connectedConversationId: null }),
}));
