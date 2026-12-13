import { create } from "zustand";
import { persist } from "zustand/middleware";
import { users as seedUsers } from "../data/mockUsers.js";
import { seedEvents, seedApprovals, seedActivity } from "../data/campusData.js";

function note(text, tone = "info") {
  return { id: Date.now() + Math.random(), text, tone, time: Date.now() };
}

const freshData = () => ({
  users: seedUsers,
  events: seedEvents,
  approvals: seedApprovals,
  activity: seedActivity,
});

export const useStore = create(
  persist(
    (set) => ({
      ...freshData(),

      addUser: (user) =>
        set((s) => ({
          users: [...s.users, { role: "viewer", ...user, id: Math.max(0, ...s.users.map((u) => u.id)) + 1 }],
          activity: [note(`${user.firstName} ${user.lastName} was added as a user`, "good"), ...s.activity].slice(0, 12),
        })),
      updateUser: (user) =>
        set((s) => ({
          users: s.users.map((u) => (u.id === user.id ? user : u)),
          activity: [note(`${user.firstName} ${user.lastName} was updated`), ...s.activity].slice(0, 12),
        })),
      removeUser: (id) =>
        set((s) => {
          const gone = s.users.find((u) => u.id === id);
          return {
            users: s.users.filter((u) => u.id !== id),
            activity: [note(`${gone.firstName} ${gone.lastName} was removed`, "bad"), ...s.activity].slice(0, 12),
          };
        }),
      restoreUser: (user, index) =>
        set((s) => {
          const next = [...s.users];
          next.splice(index, 0, user);
          return { users: next };
        }),

      addEvent: (event) =>
        set((s) => ({
          events: [...s.events, { ...event, id: Math.max(0, ...s.events.map((e) => e.id)) + 1, registered: 0 }],
          activity: [note(`New event: ${event.title}`, "good"), ...s.activity].slice(0, 12),
        })),
      updateEvent: (event) =>
        set((s) => ({
          events: s.events.map((e) => (e.id === event.id ? event : e)),
          activity: [note(`${event.title} was updated`), ...s.activity].slice(0, 12),
        })),
      deleteEvent: (id) =>
        set((s) => ({
          events: s.events.filter((e) => e.id !== id),
          activity: [note(`${s.events.find((e) => e.id === id).title} was deleted`, "bad"), ...s.activity].slice(0, 12),
        })),
      registerForEvent: (id) =>
        set((s) => ({
          events: s.events.map((e) => (e.id === id && e.registered < e.seats ? { ...e, registered: e.registered + 1 } : e)),
        })),

      decideApproval: (id, status) =>
        set((s) => {
          const item = s.approvals.find((a) => a.id === id);
          return {
            approvals: s.approvals.map((a) => (a.id === id ? { ...a, status } : a)),
            activity: [note(`${item.title} was ${status}`, status === "approved" ? "good" : "bad"), ...s.activity].slice(0, 12),
          };
        }),

      resetDemo: () => set(freshData()),
    }),
    { name: "orbit-store-v5" }
  )
);
