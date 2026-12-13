const minutesAgo = (m) => Date.now() - m * 60000;

export const eventCategories = ["Tech", "Cultural", "Sports", "Career", "Workshop"];

export const seedEvents = [
  { id: 1, title: "HackStorm 24h Hackathon", category: "Tech", date: "2026-12-18", venue: "Innovation Lab", seats: 120, registered: 96, status: "upcoming" },
  { id: 2, title: "Winter Fest Music Night", category: "Cultural", date: "2026-12-20", venue: "Open Air Theatre", seats: 400, registered: 312, status: "upcoming" },
  { id: 3, title: "Inter-Department Cricket Cup", category: "Sports", date: "2026-12-13", venue: "Main Ground", seats: 160, registered: 160, status: "ongoing" },
  { id: 4, title: "Placement Prep Bootcamp", category: "Career", date: "2026-12-15", venue: "Seminar Hall B", seats: 200, registered: 148, status: "upcoming" },
  { id: 5, title: "React Hands-on Workshop", category: "Workshop", date: "2026-12-05", venue: "CS Lab 3", seats: 60, registered: 58, status: "completed" },
  { id: 6, title: "Robotics Expo", category: "Tech", date: "2026-11-28", venue: "Central Atrium", seats: 150, registered: 121, status: "completed" },
];

export const approvalTypes = ["Leave", "Event permission", "Lab access", "Certificate", "Hostel", "Fee waiver"];

export const seedApprovals = [
  { id: 1, title: "Medical leave for 3 days", requester: "Aarav Mehta", type: "Leave", submitted: "2026-12-11", status: "pending" },
  { id: 2, title: "Hackathon venue booking", requester: "Kavya Reddy", type: "Event permission", submitted: "2026-12-11", status: "pending" },
  { id: 3, title: "Late-night lab access", requester: "Rohan Kapoor", type: "Lab access", submitted: "2026-12-10", status: "pending" },
  { id: 4, title: "Bonafide certificate", requester: "Simran Verma", type: "Certificate", submitted: "2026-12-10", status: "pending" },
  { id: 5, title: "Hostel room change", requester: "Ishaan Singh", type: "Hostel", submitted: "2026-12-10", status: "pending" },
  { id: 6, title: "Fee instalment waiver", requester: "Ananya Gupta", type: "Fee waiver", submitted: "2026-12-09", status: "pending" },
  { id: 7, title: "Club fest stage permission", requester: "Vivaan Chawla", type: "Event permission", submitted: "2026-12-09", status: "pending" },
  { id: 8, title: "Family function leave", requester: "Diya Malhotra", type: "Leave", submitted: "2026-12-08", status: "pending" },
  { id: 9, title: "Robotics kit lab access", requester: "Arjun Bhatia", type: "Lab access", submitted: "2026-12-08", status: "pending" },
  { id: 10, title: "Migration certificate", requester: "Myra Sethi", type: "Certificate", submitted: "2026-12-07", status: "pending" },
  { id: 11, title: "Guest room for parents", requester: "Kabir Sharma", type: "Hostel", submitted: "2026-12-07", status: "pending" },
  { id: 12, title: "Sports day volunteers", requester: "Sara Kaur", type: "Event permission", submitted: "2026-12-06", status: "pending" },
  { id: 13, title: "Internship NOC letter", requester: "Reyansh Dabla", type: "Certificate", submitted: "2026-12-05", status: "approved" },
  { id: 14, title: "Exam hall late entry", requester: "Anika Bansal", type: "Leave", submitted: "2026-12-04", status: "rejected" },
];

export const seedActivity = [
  { id: 1, text: "Cricket Cup went live on Main Ground", tone: "good", time: minutesAgo(12) },
  { id: 2, text: "Internship NOC letter was approved", tone: "good", time: minutesAgo(55) },
  { id: 3, text: "Exam hall late entry was rejected", tone: "bad", time: minutesAgo(140) },
  { id: 4, text: "HackStorm registrations crossed 90", tone: "info", time: minutesAgo(260) },
  { id: 5, text: "12 new approval requests this week", tone: "info", time: minutesAgo(480) },
];

export const weeklyActivity = [
  [2, 3, 5, 8, 9, 7, 4, 6, 8, 5, 3, 1],
  [3, 4, 6, 9, 10, 8, 5, 7, 9, 6, 4, 2],
  [2, 5, 7, 10, 9, 9, 6, 8, 10, 7, 3, 2],
  [3, 4, 6, 8, 10, 7, 5, 9, 9, 6, 4, 1],
  [2, 3, 5, 7, 8, 6, 4, 6, 7, 5, 3, 1],
  [1, 2, 3, 4, 5, 6, 6, 5, 4, 3, 2, 1],
  [0, 1, 2, 2, 3, 4, 4, 3, 3, 2, 1, 0],
];
export const heatDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const heatSlots = ["8", "9", "10", "11", "12", "1", "2", "3", "4", "5", "6", "7"];
