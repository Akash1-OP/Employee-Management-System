const employees = [

  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        title: "Prepare Report",
        description: "Complete the monthly financial report",
        date: "2025-09-01",
        category: "work",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Team Meeting",
        description: "Attend weekly sync with the team",
        date: "2025-09-02",
        category: "meeting",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Fix Bug #123",
        description: "Resolve login authentication issue",
        date: "2025-09-03",
        category: "coding",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    }
  },
  {
    id: 2,
    firstName: "Ishita",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Client Call",
        description: "Discuss project updates with client",
        date: "2025-09-01",
        category: "meeting",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "UI Design",
        description: "Work on homepage redesign",
        date: "2025-09-04",
        category: "design",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Code Review",
        description: "Review pull requests of teammates",
        date: "2025-09-05",
        category: "coding",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Documentation",
        description: "Update project documentation",
        date: "2025-09-06",
        category: "work",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      }
    ],
    taskCount: {
      active: 3,
      newTask: 1,
      completed: 1,
      failed: 0,
    }
  },
  {
    id: 3,
    firstName: "Rohan",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Testing",
        description: "Perform regression testing",
        date: "2025-09-02",
        category: "QA",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Fix CSS Issue",
        description: "Resolve navbar overlap bug",
        date: "2025-09-03",
        category: "coding",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Database Backup",
        description: "Take weekly database backup",
        date: "2025-09-04",
        category: "maintenance",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    }
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Deployment",
        description: "Deploy the latest release to production",
        date: "2025-09-01",
        category: "devops",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Write Tests",
        description: "Add unit tests for new features",
        date: "2025-09-02",
        category: "coding",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Training Session",
        description: "Attend Kubernetes workshop",
        date: "2025-09-07",
        category: "training",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "API Integration",
        description: "Integrate payment gateway",
        date: "2025-09-08",
        category: "coding",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      }
    ],
    taskCount: {
      active: 3,
      newTask: 1,
      completed: 1,
      failed: 0,
    }
  },
  {
    id: 5,
    firstName: "Vikram",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Market Research",
        description: "Analyze competitor features",
        date: "2025-09-01",
        category: "research",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Content Writing",
        description: "Prepare blog for new release",
        date: "2025-09-03",
        category: "content",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Social Media Post",
        description: "Publish product launch post",
        date: "2025-09-05",
        category: "marketing",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Email Campaign",
        description: "Send newsletter to users",
        date: "2025-09-06",
        category: "marketing",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    }
  }
];

const admin = [
  {
    id: 1,
    firstName: "Arjun",
    email: "admin@example.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const LocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  return { employees, admin };
};