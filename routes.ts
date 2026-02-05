import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  // Public routes
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  route("terms", "routes/terms.tsx"),

  // Admin routes
  route("admin/login", "routes/admin.login.tsx"),
  route("admin/dashboard", "routes/admin.dashboard.tsx"),
  route("admin/projects", "routes/admin.projects.tsx"),
  route("admin/clients", "routes/admin.clients.tsx"),
  route("admin/team", "routes/admin.team.tsx"),
  route("admin/calendar", "routes/admin.calendar.tsx"),
  route("admin/analytics", "routes/admin.analytics.tsx"),
  route("admin/messages", "routes/admin.messages.tsx"),
  route("admin/settings", "routes/admin.settings.tsx"),
] satisfies RouteConfig;
