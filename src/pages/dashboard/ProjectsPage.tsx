import { useState } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  Github,
  Calendar,
  Smartphone,
  Globe,
  Monitor,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Define TypeScript interfaces
interface Project {
  id: number;
  title: string;
  description: string;
  type: string;
  status: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  createdAt: string;
  featured: boolean;
}

interface ProjectForm {
  title: string;
  description: string;
  type: string;
  status: string;
  technologies: string;
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

interface ProjectDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  onSubmit: () => void;
}

const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: "E-Commerce App",
      description:
        "A full-featured shopping app with payment integration, user authentication, and real-time notifications.",
      type: "mobile",
      status: "completed",
      technologies: ["React Native", "Firebase", "Stripe"],
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop",
      liveUrl: "https://app-store-link.com",
      githubUrl: "https://github.com/username/ecommerce-app",
      createdAt: "2024-01-15",
      featured: false,
    },
    {
      id: 2,
      title: "Portfolio Website",
      description:
        "A modern, responsive portfolio website showcasing web development projects with smooth animations.",
      type: "website",
      status: "completed",
      technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop",
      liveUrl: "https://portfolio.example.com",
      githubUrl: "https://github.com/username/portfolio",
      createdAt: "2024-02-10",
      featured: true,
    },
    {
      id: 3,
      title: "Task CMS Dashboard",
      description:
        "A comprehensive project management tool with team collaboration features and real-time updates.",
      type: "webapp",
      status: "in-progress",
      technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop",
      liveUrl: "",
      githubUrl: "https://github.com/username/task-manager",
      createdAt: "2024-03-05",
      featured: false,
    },
  ]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const [formData, setFormData] = useState<ProjectForm>({
    title: "",
    description: "",
    type: "website",
    status: "planning",
    technologies: "",
    image: "",
    liveUrl: "",
    githubUrl: "",
    featured: false,
  });

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      type: "website",
      status: "planning",
      technologies: "",
      image: "",
      liveUrl: "",
      githubUrl: "",
      featured: false,
    });
  };

  const handleAddProject = () => {
    const newProject: Project = {
      id: Date.now(),
      ...formData,
      technologies: formData.technologies.split(",").map((tech) => tech.trim()),
      createdAt: new Date().toISOString().split("T")[0],
    };
    setProjects([...projects, newProject]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditProject = () => {
    if (!editingProject) return;

    const updatedProjects = projects.map((project) =>
      project.id === editingProject.id
        ? {
            ...project,
            ...formData,
            technologies: formData.technologies
              .split(",")
              .map((tech) => tech.trim()),
            id: project.id,
          }
        : project
    );
    setProjects(updatedProjects);
    setIsEditDialogOpen(false);
    setEditingProject(null);
    resetForm();
  };

  const handleDeleteProject = (projectId: number) => {
    setProjects(projects.filter((project) => project.id !== projectId));
  };

  const openEditDialog = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      type: project.type,
      status: project.status,
      technologies: project.technologies.join(", "),
      image: project.image,
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      featured: project.featured,
    });
    setIsEditDialogOpen(true);
  };

  const getProjectIcon = (type: string) => {
    switch (type) {
      case "mobile":
        return <Smartphone className="w-5 h-5" />;
      case "webapp":
        return <Monitor className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "planning":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const filteredProjects = projects.filter((project) => {
    const matchesType = activeTab === "all" || project.type === activeTab;
    const matchesStatus =
      filterStatus === "all" || project.status === filterStatus;
    return matchesType && matchesStatus;
  });

  const getProjectsByType = (type: string) => {
    return projects.filter((project) =>
      type === "all" ? true : project.type === type
    );
  };

  const tabData = [
    {
      value: "all",
      label: "All Projects",
      icon: <Monitor className="w-4 h-4" />,
      count: projects.length,
    },
    {
      value: "website",
      label: "Websites",
      icon: <Globe className="w-4 h-4" />,
      count: getProjectsByType("website").length,
    },
    {
      value: "webapp",
      label: "Web Apps",
      icon: <Monitor className="w-4 h-4" />,
      count: getProjectsByType("webapp").length,
    },
    {
      value: "mobile",
      label: "Mobile Apps",
      icon: <Smartphone className="w-4 h-4" />,
      count: getProjectsByType("mobile").length,
    },
  ];

  const OverviewSection = () => {
    return (
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 md:gap-6 md:py-6">
          <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-0 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
            <Card className="@container/card">
              <CardHeader>
                <CardDescription>Total Projects</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {projects.length}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-1.5 text-sm">
                <div className="line-clamp-1 flex gap-2 font-medium">
                  Trending up this month <IconTrendingUp className="size-4" />
                </div>
                <div className="text-muted-foreground">
                  Visitors for the last 6 months
                </div>
              </CardFooter>
            </Card>
            <Card className="@container/card">
              <CardHeader>
                <CardDescription>Completed Projects</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {projects.filter(p => p.status === "completed").length}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-1.5 text-sm">
                <div className="line-clamp-1 flex gap-2 font-medium">
                  Down 20% this period <IconTrendingDown className="size-4" />
                </div>
                <div className="text-muted-foreground">
                  Acquisition needs attention
                </div>
              </CardFooter>
            </Card>
            <Card className="@container/card">
              <CardHeader>
                <CardDescription>In-Progress Projects</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {projects.filter(p => p.status === "in-progress").length}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-1.5 text-sm">
                <div className="line-clamp-1 flex gap-2 font-medium">
                  Strong user retention <IconTrendingUp className="size-4" />
                </div>
                <div className="text-muted-foreground">
                  Engagement exceed targets
                </div>
              </CardFooter>
            </Card>
            <Card className="@container/card">
              <CardHeader>
                <CardDescription>Featured Projects</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {projects.filter(p => p.featured).length}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-1.5 text-sm">
                <div className="line-clamp-1 flex gap-2 font-medium">
                  Steady performance increase{" "}
                  <IconTrendingUp className="size-4" />
                </div>
                <div className="text-muted-foreground">
                  Meets growth projections
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    );
  };

  const ProjectsGrid = ({ projects }: { projects: Project[] }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-200 flex flex-col h-full p-0 pb-6">
          
          <div className="aspect-video w-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                {getProjectIcon(project.type)}
              </div>
            )}
          </div>

          <CardHeader className="flex-grow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 mb-2">
                {getProjectIcon(project.type)}
                <CardTitle className="text-lg">{project.title}</CardTitle>
              </div>
              <Badge className={`text-xs ${getStatusColor(project.status)}`}>
                {project.status.replace('-', ' ')}
              </Badge>
            </div>
            <CardDescription className="text-sm line-clamp-3">
              {project.description}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1">
                {project.technologies.slice(0, 3).map((tech, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
                {project.technologies.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{project.technologies.length - 3} more
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Calendar className="w-4 h-4" />
                {new Date(project.createdAt).toLocaleDateString()}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex justify-between pt-4">
            <div className="flex gap-2">
              {project.liveUrl && (
                <Button size="sm" variant="outline" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Live
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button size="sm" variant="outline" asChild>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-1" />
                    Code
                  </a>
                </Button>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => openEditDialog(project)}
              >
                <Edit2 className="w-4 h-4" />
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-800">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete "{project.title}".
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => handleDeleteProject(project.id)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );

  const ProjectDialog = ({
    isOpen,
    onOpenChange,
    title,
    onSubmit,
  }: ProjectDialogProps) => (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Fill in the details for your project. All fields are optional except title and type.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Project Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="Enter project title"
              />
            </div>
            <div>
              <Label htmlFor="type">Project Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({...formData, type: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="webapp">Web Application</SelectItem>
                  <SelectItem value="mobile">Mobile App</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Describe your project"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({...formData, status: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="technologies">Technologies (comma separated)</Label>
              <Input
                id="technologies"
                value={formData.technologies}
                onChange={(e) => setFormData({...formData, technologies: e.target.value})}
                placeholder="React, Node.js, MongoDB"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="image">Project Image URL</Label>
            <Input
              id="image"
              value={formData.image}
              onChange={(e) => setFormData({...formData, image: e.target.value})}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="liveUrl">Live URL</Label>
              <Input
                id="liveUrl"
                value={formData.liveUrl}
                onChange={(e) => setFormData({...formData, liveUrl: e.target.value})}
                placeholder="https://project.com"
              />
            </div>
            <div>
              <Label htmlFor="githubUrl">GitHub URL</Label>
              <Input
                id="githubUrl"
                value={formData.githubUrl}
                onChange={(e) => setFormData({...formData, githubUrl: e.target.value})}
                placeholder="https://github.com/username/project"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) => setFormData({...formData, featured: e.target.checked})}
              className="rounded border-gray-300"
            />
            <Label htmlFor="featured">Featured Project</Label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={onSubmit}>
            {title.includes('Add') ? 'Add Project' : 'Update Project'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="min-h-screen ">
      <div className="container mx-auto px-4 py-2">

        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Projects Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your organization's teams and members
            </p>
          </div>
        </div>

        {/* Stats Overview */}
        <OverviewSection />

        {/* Filters and Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4 mt-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <TabsList className="grid w-full sm:w-auto grid-cols-4 sm:grid-cols-4">
              {tabData.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="flex items-center gap-2 text-sm"
                >
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(" ")[0]}</span>
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {tab.count}
                  </Badge>
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="flex items-center gap-4">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                </SelectContent>
              </Select>

              <Dialog
                open={isAddDialogOpen}
                onOpenChange={setIsAddDialogOpen}
              >
                <DialogTrigger asChild>
                  <Button className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Project
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
          </div>

          {/* Tab Content */}
          <div className="mt-4">
            {tabData.map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="mt-0">
                <ProjectsGrid projects={filteredProjects} />
              </TabsContent>
            ))}
          </div>
        </Tabs>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
            <div className="text-gray-400 mb-4">
              <Monitor className="w-16 h-16 mx-auto mb-4" />
              <p className="text-xl font-medium">No projects found</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {activeTab !== 'all' || filterStatus !== 'all' 
                  ? 'Try adjusting your filters' 
                  : 'Start by adding your first project'
                }
              </p>
              <Button className="mt-4" onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Add Project Dialog */}
      <ProjectDialog
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        title="Add New Project"
        onSubmit={handleAddProject}
      />

      {/* Edit Project Dialog */}
      <ProjectDialog
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        title="Edit Project"
        onSubmit={handleEditProject}
      />
    </div>
  );
};

export default ProjectsPage;