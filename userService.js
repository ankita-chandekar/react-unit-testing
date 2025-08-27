export const getUsers = async () => {
  // Simulate async fetch
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          name: "Emily",
          email: "Emily@example.com",
          role: "Admin",
          avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Emily",
        },
        {
          id: 2,
          name: "Lily",
          email: "Lily@example.com",
          role: "Editor",
          avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Lily",
        },
        {
          id: 3,
          name: "Isabella",
          email: "Isabella@example.com",
          role: "Viewer",
          avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Isabella",
        },
      ]);
    }, 1000);
  });
};
