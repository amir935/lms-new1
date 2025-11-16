export const SideMenuItem = [
    {
        title: 'Dashboard',
        children: [
            { title: 'Home', path: '/' },
            { title: 'Admin Dashboard', path: '/admin' },

        ],

    },
    {
        title: 'Courses',
        children: [
            { title: 'Courses', path: '/admin/courses' },
            { title: 'Create Course', path: '/admin/courses/create-course' },
            { title: 'Create Phase', path: '/admin/courses/create-phase' },
            { title: 'Create Week', path: '/admin/courses/create-week' },
            { title: 'Create Week Component', path: '/admin/courses/create-week-component' },
            { title: 'Supplementary Course offerings', path: '/admin/courses/supplementary-course-offerings' },

        ],
    },
    {
        title: 'Classes',
        children: [
            { title: 'Courses', path: '/admin/classes/create-class' },
            { title: 'Add Video', path: '/admin/classes/add-class-video' },
            { title: 'Add Live Video', path: '/admin/classes/add-live-video' },
            { title: 'Create Checklist', path: '/admin/classes/create-checklist' },
            { title: 'Create Week Component', path: '/admin/classes/create-class-component' },


        ],
    },
    {
        title: 'Batch & Group',
        children: [
            { title: 'Batch', path: '/admin/batches/create-batch' },
            { title: 'Group', path: '/admin/batches/manage-group' },
            { title: 'Batch Instructors', path: '/admin/batches/assign-instructor' },
            { title: 'Course INstructors', path: '/admin/batches/assign-team-members' },



        ]
    },

    {
        title: 'Add Content',
        children: [
            { title: 'Batch', path: '/admin/courses/add-week-content' },
            { title: 'Group', path: '/admin/courses/add-class-content' },
        ]
    },

    {
        title: 'Assign',
        children: [
            { title: 'Assign Week', path: '/admin/classes/assign-week' },
            { title: 'Batch Instructors', path: '/admin/classes/assign-instructor' },
            { title: 'Course Instructors', path: '/admin/classes//assign-team-members' },
        ]
    },
    {
        title: 'User Hub',
        children: [
            { title: 'Registration', path: '/admin/request-to-join-class' },
            { title: 'List of Users', path: '/admin/users' },
            { title: 'List Of Students', path: '/admin/students' },
            { title: 'Group Confirmation', path: 'group-confirmation' },
        ]
    },

    {
        title: 'Sessions',
        children: [
            { title: 'Live Sessions', path: '/admin/live-session' },
            { title: 'Group Sessions', path: '/admin/group-session' },
            { title: 'Open Sessions', path: '/admin/open-session' },

        ]
    },

    {
        title: 'Schedule',
        children: [
            { title: 'My Schedule', path: '/admin/schedule' },


        ]
    },

    ,

    {
        title: 'Report',
        children: [
            { title: 'Checklist', path: '/admin/reports/checklist' },
            { title: 'Watched', path: '/admin/reports/watched' },
            { title: 'Attendance', path: '/admin/reports/attendance' },
            { title: 'Completion', path: '/admin/reports/completion' },
            { title: 'Weekly Report', path: '/admin/reports/weekly-report' },


        ]
    },
]