export interface Project {
  id: string;
  name: string;
  client: string;
  category: string;
  deliverables: string;
  results: string;
  imageUrl: string;
  status: "active" | "completed" | "in-review" | "on-hold";
  deadline: string;
  progress: number;
  teamAssigned: string[];
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  totalProjects: number;
  totalRevenue: number;
  status: "active" | "past" | "potential";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  activeProjects: number;
  availability: "available" | "busy" | "on-leave";
  skills: string[];
  imageUrl: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  date: string;
  status: "new" | "in-progress" | "converted" | "rejected";
}

export const mockProjects: Project[] = [
  {
    id: "1",
    name: "Fashion Brand Social Media Campaign",
    client: "StyleCraft Fashion",
    category: "Social Media",
    deliverables: "30 Instagram posts, 15 Reels, 20 Stories",
    results: "300% engagement increase",
    imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=600&fit=crop",
    status: "completed",
    deadline: "2025-02-15",
    progress: 100,
    teamAssigned: ["1", "2"],
  },
  {
    id: "2",
    name: "Tech Startup Product Launch Video",
    client: "TechFlow Solutions",
    category: "Video Production",
    deliverables: "2-minute product video, 5 short teasers",
    results: "1M+ views, 15% conversion rate",
    imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop",
    status: "active",
    deadline: "2025-02-20",
    progress: 75,
    teamAssigned: ["2", "5"],
  },
  {
    id: "3",
    name: "Fitness Influencer Content Package",
    client: "FitLife Pro",
    category: "Full Service",
    deliverables: "60-day content calendar, 90 pieces of content",
    results: "50K new followers in 2 months",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
    status: "active",
    deadline: "2025-03-01",
    progress: 60,
    teamAssigned: ["1", "3", "4"],
  },
];

export const mockClients: Client[] = [
  {
    id: "1",
    name: "Priya Sharma",
    company: "StyleCraft Fashion",
    email: "priya@stylecraft.com",
    phone: "+91-98765-43210",
    totalProjects: 5,
    totalRevenue: 250000,
    status: "active",
  },
  {
    id: "2",
    name: "Rahul Verma",
    company: "TechFlow Solutions",
    email: "rahul@techflow.com",
    phone: "+91-98765-43211",
    totalProjects: 3,
    totalRevenue: 180000,
    status: "active",
  },
];

export const mockTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Creative Director",
    role: "Founder & Creative Director",
    activeProjects: 8,
    availability: "busy",
    skills: ["Strategy", "Creative Direction", "Brand Development"],
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: "2",
    name: "Video Production Lead",
    role: "Head of Video Production",
    activeProjects: 5,
    availability: "available",
    skills: ["Video Editing", "Motion Graphics", "Color Grading"],
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: "3",
    name: "Social Media Expert",
    role: "Social Media Strategist",
    activeProjects: 6,
    availability: "available",
    skills: ["Social Strategy", "Content Planning", "Analytics"],
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
];

export const mockInquiries: Inquiry[] = [
  {
    id: "1",
    name: "Amit Kumar",
    email: "amit@example.com",
    phone: "+91-98765-00001",
    service: "Social Media Content",
    budget: "₹25,000 - ₹50,000",
    message: "Looking for Instagram content creation for my fashion brand",
    date: "2025-01-15",
    status: "new",
  },
  {
    id: "2",
    name: "Sneha Patel",
    email: "sneha@example.com",
    phone: "+91-98765-00002",
    service: "Video Production",
    budget: "₹50,000 - ₹1,00,000",
    message: "Need a product launch video for our tech startup",
    date: "2025-01-14",
    status: "in-progress",
  },
];
