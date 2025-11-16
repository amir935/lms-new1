export interface MenuItem {
  title: string;
  children: MenuItemChild[];
}

export interface MenuItemChild {
  title: string;
  path: string;
}

export const menuItem: MenuItem[] = [
  {
    title: "Course Management",
    children: [
      { title: "All Courses", path: "/course/all-courses" },
      { title: "Create Course", path: "/course/create" },
      { title: "Create Phase", path: "/course/create-phase" },
      { title: "Create Week", path: "/course/create-week" },
      { title: "Create Week Component", path: "/course/create-week-component" },
      { title: "Add Week Content", path: "/course/add-week-content" },
      { title: "Supplementary Course Offerings", path: "/course/supplementary-offerings" },
      { title: "Select Supplementary Course", path: "/course/select-supplementary" },
    ],
  },

  {
    title: "Class Management",
    children: [
      { title: "Create Class", path: "/class/create" },
      { title: "Add Class Video", path: "/class/add-video" },
      { title: "Create Checklist", path: "/class/create-checklist" },
      { title: "Create Class Component", path: "/class/create-component" },
      { title: "Add Class Content", path: "/class/add-content" },
      { title: "Assign Week", path: "/class/assign-week" },
    ],
  },

  {
    title: "Batch Management",
    children: [
      { title: "Create Batch", path: "/batch/create" },
      { title: "Create Group", path: "/batch/create-group" },
      { title: "Assign Batch Instructors", path: "/batch/assign-instructors" },
      { title: "Assign Course Instructors", path: "/course/assign-instructors" },
      { title: "Instructor Schedule", path: "/instructor/schedule" },
    ],
  },

  {
    title: "User Management",
    children: [
      { title: "List Of Users", path: "/users" },
      { title: "List Of Students", path: "/students" },
      { title: "Confirm Group Request", path: "/group/confirm-request" },
    ],
  },

  {
    title: "Session Management",
    children: [
      { title: "Create Live Session", path: "/session/create-live" },
      { title: "Create Group Session", path: "/session/create-group" },
      { title: "Add Live Class Video", path: "/session/add-video" },
      { title: "Create Open Session", path: "/session/create-open" },
    ],
  },

  {
    title: "Report Management",
    children: [
      { title: "Watched Videos", path: "/report/watched-videos" },
      { title: "Checklist", path: "/report/checklist" },
      { title: "Attendance", path: "/report/attendance" },
      { title: "Completion", path: "/report/completion" },
      { title: "Weekly Report", path: "/report/weekly" },
    ],
  },
];