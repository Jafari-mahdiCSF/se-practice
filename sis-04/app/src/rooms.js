/* The catalog: fictional rooms only. Each room owns its bookings, so a check can never read another room's data. */

export const ROOMS = [
  {
    id: "a101",
    name: "A-101 \u00b7 Lecture Hall",
    capacity: 40,
    equipment: ["projector", "whiteboard"],
    blocked: false,
    note: "",
    bookings: [{ start: 600, end: 660 }]
  },
  {
    id: "b214",
    name: "B-214 \u00b7 Study Room",
    capacity: 6,
    equipment: ["whiteboard"],
    blocked: false,
    note: "",
    bookings: [{ start: 660, end: 720 }]
  },
  {
    id: "c305",
    name: "C-305 \u00b7 Computer Lab",
    capacity: 24,
    equipment: ["projector", "computers"],
    blocked: true,
    note: "maintenance until 20 October",
    bookings: []
  },
  {
    id: "d410",
    name: "D-410 \u00b7 Seminar Room",
    capacity: 12,
    equipment: ["projector", "whiteboard", "video"],
    blocked: false,
    note: "",
    bookings: [{ start: 540, end: 600 }]
  },
  {
    id: "e512",
    name: "E-512 \u00b7 Workshop",
    capacity: 8,
    equipment: ["whiteboard", "video"],
    blocked: false,
    note: "",
    bookings: []
  }
];

/* The equipment a student can ask for. The labels are only for the page. */
export const EQUIPMENT = [
  { id: "projector", label: "Projector" },
  { id: "whiteboard", label: "Whiteboard" },
  { id: "video", label: "Video link" },
  { id: "computers", label: "Computers" }
];
