import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tickets: [
    {
      id: 'TKT-1001',
      userId: 1,
      name: 'Demo Customer',
      email: 'user@nexashop.com',
      message: 'My recent order #ORD-882 is marked as pending. Could you check the status?',
      status: 'open',
      date: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: 'TKT-1002',
      userId: null,
      name: 'Guest User',
      email: 'guest@example.com',
      message: 'I received the wrong item in my delivery. Please advise on returns.',
      status: 'open',
      date: new Date(Date.now() - 7200000).toISOString(),
    }
  ],
};

const supportSlice = createSlice({
  name: 'support',
  initialState,
  reducers: {
    addTicket: (state, action) => {
      state.tickets.unshift({
        id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'open',
        date: new Date().toISOString(),
        ...action.payload,
      });
    },
    resolveTicket: (state, action) => {
      const ticket = state.tickets.find(t => t.id === action.payload);
      if (ticket) {
        ticket.status = 'resolved';
      }
    },
    replyTicket: (state, action) => {
      const { id, reply } = action.payload;
      const ticket = state.tickets.find(t => t.id === id);
      if (ticket) {
        ticket.adminReply = reply;
        ticket.status = 'resolved';
      }
    },
    deleteTicket: (state, action) => {
      state.tickets = state.tickets.filter(t => t.id !== action.payload);
    }
  },
});

export const { addTicket, resolveTicket, replyTicket, deleteTicket } = supportSlice.actions;
export const selectTickets = (state) => state.support.tickets;
export default supportSlice.reducer;
