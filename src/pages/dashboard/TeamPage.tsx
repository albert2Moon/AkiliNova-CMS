/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  User,
  Users,
  //   Mail,
  //   Shield,
  //   CheckCircle2,
  MoreVertical,
  //   ChevronDown,
  //   ChevronLeft,
  //   ChevronRight,
  //   ChevronsLeft,
  //   ChevronsRight,
  //   GripVertical,
  //   CircleCheckFilled,
  //   Loader,
  //   LayoutColumns,
  TrendingUp,
} from "lucide-react";
import { Badge, badgeVariants } from "@/components/ui/badge";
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
  //   DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Separator } from "@/components/ui/separator";
// import { Checkbox } from "@/components/ui/checkbox";
import { format } from "date-fns";
import { TeamsTable } from "@/components/user-table";
import { teamSchema } from "@/constants/Constants";

// Define TypeScript interfaces
interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive" | "pending";
  joinDate: string;
  lastActive: string;
  avatarUrl?: string;
}

interface Team {
  id: number;
  name: string;
  description: string;
  members: number[];
  createdAt: string;
  projects: number;
}

interface TeamForm {
  name: string;
  description: string;
}

const TeamsPage = () => {
  // Team members data
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: 1,
      name: "Alex Johnson",
      email: "alex.johnson@example.com",
      role: "Frontend Developer",
      status: "active",
      joinDate: "2023-01-15",
      lastActive: "2024-05-10",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    {
      id: 2,
      name: "Sarah Williams",
      email: "sarah.w@example.com",
      role: "UI/UX Designer",
      status: "active",
      joinDate: "2023-03-22",
      lastActive: "2024-05-11",
      avatarUrl:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
    {
      id: 3,
      name: "Michael Chen",
      email: "michael.c@example.com",
      role: "Backend Developer",
      status: "active",
      joinDate: "2023-05-10",
      lastActive: "2024-05-09",
      avatarUrl:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    },
    {
      id: 4,
      name: "Emma Rodriguez",
      email: "emma.r@example.com",
      role: "Product Manager",
      status: "active",
      joinDate: "2023-02-18",
      lastActive: "2024-05-12",
      avatarUrl:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop",
    },
    {
      id: 5,
      name: "David Kim",
      email: "david.k@example.com",
      role: "DevOps Engineer",
      status: "pending",
      joinDate: "2024-04-01",
      lastActive: "2024-04-01",
    },
    {
      id: 6,
      name: "Priya Sharma",
      email: "priya.s@example.com",
      role: "QA Engineer",
      status: "inactive",
      joinDate: "2023-08-15",
      lastActive: "2024-03-20",
    },
  ]);

  // Teams data
  const [teams, setTeams] = useState<Team[]>([
    {
      id: 1,
      name: "Frontend Team",
      description: "Responsible for client-facing applications",
      members: [1, 2],
      createdAt: "2023-02-10",
      projects: 5,
    },
    {
      id: 2,
      name: "Backend Team",
      description: "Manages server infrastructure and APIs",
      members: [3, 6],
      createdAt: "2023-03-15",
      projects: 7,
    },
    {
      id: 3,
      name: "Product Team",
      description: "Oversees product strategy and roadmap",
      members: [4],
      createdAt: "2023-01-20",
      projects: 3,
    },
  ]);

  // Dialog states
  const [isAddTeamDialogOpen, setIsAddTeamDialogOpen] = useState(false);
  const [isEditTeamDialogOpen, setIsEditTeamDialogOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [isAddMemberDialogOpen, setIsAddMemberDialogOpen] = useState(false);

  // Table states
  const [activeTab, setActiveTab] = useState("members");


  // Form states
  const [teamFormData, setTeamFormData] = useState<TeamForm>({
    name: "",
    description: "",
  });

  const [newMemberFormData, setNewMemberFormData] = useState({
    name: "",
    email: "",
    role: "Developer",
  });

  // Reset forms
  const resetTeamForm = () => {
    setTeamFormData({
      name: "",
      description: "",
    });
  };

  const resetMemberForm = () => {
    setNewMemberFormData({
      name: "",
      email: "",
      role: "Developer",
    });
  };

  // Team CRUD operations
  const handleAddTeam = () => {
    const newTeam: Team = {
      id: Date.now(),
      ...teamFormData,
      members: [],
      createdAt: new Date().toISOString().split("T")[0],
      projects: 0,
    };
    setTeams([...teams, newTeam]);
    setIsAddTeamDialogOpen(false);
    resetTeamForm();
  };

  const handleEditTeam = () => {
    if (!editingTeam) return;

    const updatedTeams = teams.map((team) =>
      team.id === editingTeam.id ? { ...team, ...teamFormData } : team
    );
    setTeams(updatedTeams);
    setIsEditTeamDialogOpen(false);
    setEditingTeam(null);
    resetTeamForm();
  };

  const handleDeleteTeam = (teamId: number) => {
    setTeams(teams.filter((team) => team.id !== teamId));
  };

  const openEditTeamDialog = (team: Team) => {
    setEditingTeam(team);
    setTeamFormData({
      name: team.name,
      description: team.description,
    });
    setIsEditTeamDialogOpen(true);
  };

  // Member operations
  const handleAddMember = () => {
    const newMember: TeamMember = {
      id: Date.now(),
      name: newMemberFormData.name,
      email: newMemberFormData.email,
      role: newMemberFormData.role,
      status: "pending",
      joinDate: new Date().toISOString().split("T")[0],
      lastActive: new Date().toISOString().split("T")[0],
    };
    setTeamMembers([...teamMembers, newMember]);
    setIsAddMemberDialogOpen(false);
    resetMemberForm();
  };

  const handleDeleteMember = (memberId: number) => {
    setTeamMembers(teamMembers.filter((member) => member.id !== memberId));

    // Remove member from all teams
    const updatedTeams = teams.map((team) => ({
      ...team,
      members: team.members.filter((id) => id !== memberId),
    }));
    setTeams(updatedTeams);
  };


  // Overview Section
  const OverviewSection = () => {
    const activeMembers = teamMembers.filter(
      (m) => m.status === "active"
    ).length;
    const pendingMembers = teamMembers.filter(
      (m) => m.status === "pending"
    ).length;

    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription>Total Members</CardDescription>
            <CardTitle className="text-3xl font-semibold">
              {teamMembers.length}
            </CardTitle>
          </CardHeader>
          <CardFooter>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>+2 this month</span>
            </div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Active Members</CardDescription>
            <CardTitle className="text-3xl font-semibold">
              {activeMembers}
            </CardTitle>
          </CardHeader>
          <CardFooter>
            <div className="text-sm text-muted-foreground">
              {Math.round((activeMembers / teamMembers.length) * 100)}% of total
            </div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Pending Invites</CardDescription>
            <CardTitle className="text-3xl font-semibold">
              {pendingMembers}
            </CardTitle>
          </CardHeader>
          <CardFooter>
            <div className="text-sm text-muted-foreground">
              Awaiting confirmation
            </div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Teams</CardDescription>
            <CardTitle className="text-3xl font-semibold">
              {teams.length}
            </CardTitle>
          </CardHeader>
          <CardFooter>
            <div className="text-sm text-muted-foreground">
              {teams.reduce((sum, team) => sum + team.projects, 0)} total
              projects
            </div>
          </CardFooter>
        </Card>
      </div>
    );
  };

  // Team Dialog Component
  const TeamDialog = ({
    isOpen,
    onOpenChange,
    title,
    onSubmit,
  }: {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    onSubmit: () => void;
  }) => (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {title.includes("Add")
              ? "Create a new team"
              : "Update team details"}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div>
            <Label htmlFor="name">Team Name</Label>
            <Input
              id="name"
              value={teamFormData.name}
              onChange={(e) =>
                setTeamFormData({ ...teamFormData, name: e.target.value })
              }
              placeholder="Enter team name"
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={teamFormData.description}
              onChange={(e) =>
                setTeamFormData({
                  ...teamFormData,
                  description: e.target.value,
                })
              }
              placeholder="Team purpose or responsibilities"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={onSubmit}>
            {title.includes("Add") ? "Create Team" : "Update Team"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  // Add Member Dialog
  const AddMemberDialog = () => (
    <Dialog
      open={isAddMemberDialogOpen}
      onOpenChange={setIsAddMemberDialogOpen}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add Team Member</DialogTitle>
          <DialogDescription>
            Invite a new member to your organization
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div>
            <Label htmlFor="memberName">Full Name</Label>
            <Input
              id="memberName"
              value={newMemberFormData.name}
              onChange={(e) =>
                setNewMemberFormData({
                  ...newMemberFormData,
                  name: e.target.value,
                })
              }
              placeholder="Enter full name"
            />
          </div>

          <div>
            <Label htmlFor="memberEmail">Email</Label>
            <Input
              id="memberEmail"
              type="email"
              value={newMemberFormData.email}
              onChange={(e) =>
                setNewMemberFormData({
                  ...newMemberFormData,
                  email: e.target.value,
                })
              }
              placeholder="member@example.com"
            />
          </div>

          <div>
            <Label htmlFor="memberRole">Role</Label>
            <Select
              value={newMemberFormData.role}
              onValueChange={(value) =>
                setNewMemberFormData({ ...newMemberFormData, role: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Developer">Developer</SelectItem>
                <SelectItem value="Designer">Designer</SelectItem>
                <SelectItem value="Product Manager">Product Manager</SelectItem>
                <SelectItem value="QA Engineer">QA Engineer</SelectItem>
                <SelectItem value="DevOps">DevOps</SelectItem>
                <SelectItem value="Admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setIsAddMemberDialogOpen(false)}
          >
            Cancel
          </Button>
          <Button onClick={handleAddMember}>Add Member</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );



  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-2">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Team Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your organization's teams and members
            </p>
          </div>
        </div>

        <OverviewSection />

        {/* Tabs for switching between views */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8">
          <div className="flex justify-between items-center mb-6">
            <TabsList>
              <TabsTrigger value="members">
                <User className="w-4 h-4 mr-2" /> Members
              </TabsTrigger>
              <TabsTrigger value="teams">
                <Users className="w-4 h-4 mr-2" /> Teams
              </TabsTrigger>
            </TabsList>
            {activeTab === "members" && (
              <Button onClick={() => setIsAddMemberDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" /> Add Member
              </Button>
            )}

            {activeTab === "teams" && (
              <Button onClick={() => setIsAddTeamDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" /> Create Team
              </Button>
            )}
          </div>

          <TabsContent value="members">
            <TeamsTable data={teamMembers} />
          </TabsContent>

          <TabsContent value="teams">
            <div className="rounded-lg border p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {teams.map((team) => (
                  <Card
                    key={team.id}
                    className="hover:shadow-lg transition-shadow duration-200"
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-primary" />
                            {team.name}
                          </CardTitle>
                          <CardDescription className="mt-2">
                            {team.description}
                          </CardDescription>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => openEditTeamDialog(team)}
                            >
                              <Edit2 className="w-4 h-4 mr-2" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => handleDeleteTeam(team.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <span>{team.members.length} members</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">
                            Created:
                          </span>
                          <span>
                            {format(new Date(team.createdAt), "MMM d, yyyy")}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4">
                        <Label>Members</Label>
                        <div className="flex -space-x-2 mt-2">
                          {team.members.slice(0, 5).map((memberId) => {
                            const member = teamMembers.find(
                              (m) => m.id === memberId
                            );
                            if (!member) return null;
                            return (
                              <Avatar
                                key={memberId}
                                className="border-2 border-background"
                              >
                                <AvatarImage src={member.avatarUrl} />
                                <AvatarFallback>
                                  {member.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                            );
                          })}
                          {team.members.length > 5 && (
                            <div className="bg-gray-100 dark:bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center text-xs">
                              +{team.members.length - 5}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>

                    <CardFooter className="justify-between">
                      <Badge variant="secondary">
                        {team.projects} active projects
                      </Badge>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </CardFooter>
                  </Card>
                ))}

                {/* Add New Team Card */}
                <Card className="border-dashed border-2 hover:border-primary cursor-pointer flex items-center justify-center">
                  <Button
                    variant="ghost"
                    className="flex flex-col items-center gap-2 h-full w-full py-8"
                    onClick={() => setIsAddTeamDialogOpen(true)}
                  >
                    <Plus className="w-10 h-10 text-muted-foreground" />
                    <span className="font-medium">Create New Team</span>
                  </Button>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialogs */}
      <TeamDialog
        isOpen={isAddTeamDialogOpen}
        onOpenChange={setIsAddTeamDialogOpen}
        title="Create New Team"
        onSubmit={handleAddTeam}
      />

      <TeamDialog
        isOpen={isEditTeamDialogOpen}
        onOpenChange={setIsEditTeamDialogOpen}
        title="Edit Team"
        onSubmit={handleEditTeam}
      />

      <AddMemberDialog />
    </div>
  );
};

export default TeamsPage;
