import { useState, ChangeEvent, FormEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Calendar, Clock, Users, MessageSquare, BarChart3 } from "lucide-react";

/* ---------------- Types ---------------- */
interface Event {
  id: number;
  title: string;
  event_date: string;
  status: "approved" | "pending" | "completed";
  current_registrations: number;
  capacity: number;
  created_at: string;
  mode: "online" | "offline";
  location: string;
  category: string;
}

interface Registration {
  id: number;
  name: string;
  studentId: string;
  registrationDate: string;
}

interface Feedback {
  student: string;
  rating: number;
  comment: string;
}

interface CreateEventForm {
  title: string;
  description: string;
  category: "" | "technical" | "cultural" | "academic" | "sports";
  mode: "" | "online" | "offline";
  location: string;
  eventDate: string;
  capacity: string;
}

interface OrganizerDashboardContentProps {
  activeSection: string;
}

/* ---------------- Mock Data ---------------- */
const mockEvents: Event[] = [
  {
    id: 1,
    title: "TechFest 2024",
    event_date: "2024-03-15",
    status: "approved",
    current_registrations: 250,
    capacity: 300,
    created_at: "2024-02-01",
    mode: "offline",
    location: "Main Auditorium",
    category: "technical",
  },
  {
    id: 2,
    title: "AI Workshop",
    event_date: "2024-03-20",
    status: "pending",
    current_registrations: 45,
    capacity: 50,
    created_at: "2024-02-15",
    mode: "online",
    location: "Zoom Meeting",
    category: "technical",
  },
  {
    id: 3,
    title: "Cultural Night",
    event_date: "2024-02-10",
    status: "completed",
    current_registrations: 180,
    capacity: 200,
    created_at: "2024-01-20",
    mode: "offline",
    location: "Open Theatre",
    category: "cultural",
  },
];

const mockRegistrations: Record<number, Registration[]> = {
  1: [
    { id: 1, name: "John Doe", studentId: "CS001", registrationDate: "2024-02-05" },
    { id: 2, name: "Jane Smith", studentId: "CS002", registrationDate: "2024-02-06" },
    { id: 3, name: "Mike Johnson", studentId: "EE001", registrationDate: "2024-02-07" },
  ],
  2: [{ id: 4, name: "Sarah Wilson", studentId: "CS003", registrationDate: "2024-02-16" }],
  3: [
    { id: 5, name: "Alex Brown", studentId: "ME001", registrationDate: "2024-01-25" },
    { id: 6, name: "Lisa Davis", studentId: "CE001", registrationDate: "2024-01-26" },
  ],
};

const mockFeedback: Record<number, Feedback[]> = {
  3: [
    { student: "Alex Brown", rating: 5, comment: "Excellent cultural event!" },
    { student: "Lisa Davis", rating: 4, comment: "Great performances." },
  ],
};

/* ---------------- Main Component ---------------- */
export const OrganizerDashboardContent = ({ activeSection }: OrganizerDashboardContentProps) => {
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [createEventForm, setCreateEventForm] = useState<CreateEventForm>({
    title: "",
    description: "",
    category: "",
    mode: "",
    location: "",
    eventDate: "",
    capacity: "",
  });

  const { profile } = useAuth();
  const { toast } = useToast();

  /* ---------------- Handlers ---------------- */
  const handleCreateEvent = (e: FormEvent) => {
    e.preventDefault();
    if (!createEventForm.mode || !createEventForm.category) return;

    const newEvent: Event = {
      id: events.length + 1,
      title: createEventForm.title,
      event_date: createEventForm.eventDate,
      status: "pending",
      current_registrations: 0,
      capacity: parseInt(createEventForm.capacity),
      created_at: new Date().toISOString().split("T")[0],
      mode: createEventForm.mode,
      location: createEventForm.location,
      category: createEventForm.category,
    };
    setEvents([...events, newEvent]);
    toast({ title: "Event Created!", description: "Your event has been submitted for approval." });
    setCreateEventForm({ title: "", description: "", category: "", mode: "", location: "", eventDate: "", capacity: "" });
  };

  /* ---------------- Section Rendering ---------------- */
  if (activeSection === "dashboard") {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Welcome, {profile?.full_name || "Organizer"}!</h1>
        <p className="text-muted-foreground">Manage your events and track performance.</p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Events", value: events.length, icon: <Calendar className="h-4 w-4 text-accent" />, sub: "Events created" },
            { label: "Pending Approvals", value: events.filter((e) => e.status === "pending").length, icon: <Clock className="h-4 w-4 text-warning" />, sub: "Awaiting admin review" },
            { label: "Approved Events", value: events.filter((e) => e.status === "approved").length, icon: <Users className="h-4 w-4 text-success" />, sub: "Live events" },
            { label: "Total Registrations", value: events.reduce((sum, e) => sum + e.current_registrations, 0), icon: <MessageSquare className="h-4 w-4 text-accent" />, sub: "Across all events" },
          ].map((stat, i) => (
            <Card key={i}>
              <CardHeader className="flex justify-between pb-2">
                <CardTitle className="text-sm">{stat.label}</CardTitle>
                {stat.icon}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <EventList events={events} />
      </div>
    );
  }

  if (activeSection === "events") return <EventList events={events} />;
  if (activeSection === "create") return <CreateEventForm form={createEventForm} setForm={setCreateEventForm} onSubmit={handleCreateEvent} />;
  if (activeSection === "registrations") return <RegistrationList events={events} />;
  if (activeSection === "reports") return <ReportSection events={events} />;

  return <p>Section not found</p>;
};

/* ---------------- Reusable Components ---------------- */
const EventList = ({ events }: { events: Event[] }) => (
  <Card>
    <CardHeader><CardTitle>My Events</CardTitle></CardHeader>
    <CardContent className="space-y-4">
      {events.map((event) => (
        <div key={event.id} className="p-3 border rounded flex justify-between">
          <div>
            <h4 className="font-medium">{event.title}</h4>
            <p className="text-sm text-muted-foreground">{new Date(event.event_date).toLocaleDateString()} • {event.current_registrations}/{event.capacity} registered</p>
          </div>
          <Badge className={event.status === "approved" ? "bg-green-500" : event.status === "pending" ? "bg-yellow-500" : "bg-blue-500"}>{event.status}</Badge>
        </div>
      ))}
    </CardContent>
  </Card>
);

const CreateEventForm = ({
  form,
  setForm,
  onSubmit,
}: {
  form: CreateEventForm;
  setForm: React.Dispatch<React.SetStateAction<CreateEventForm>>;
  onSubmit: (e: FormEvent) => void;
}) => (
  <Card>
    <CardHeader><CardTitle>Create Event</CardTitle></CardHeader>
    <CardContent>
      <form onSubmit={onSubmit} className="space-y-4">
        <FormField label="Event Title" value={form.title} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm(prev => ({ ...prev, title: e.target.value }))} required />
        <div>
          <Label>Description</Label>
          <Textarea value={form.description} onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))} required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <SelectField label="Category" value={form.category} onValueChange={(value) => setForm(prev => ({ ...prev, category: value as CreateEventForm["category"] }))} items={["technical", "cultural", "academic", "sports"]} />
          <SelectField label="Mode" value={form.mode} onValueChange={(value) => setForm(prev => ({ ...prev, mode: value as CreateEventForm["mode"] }))} items={["online", "offline"]} />
        </div>

        {form.mode === "offline" && <FormField label="Location" value={form.location} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm(prev => ({ ...prev, location: e.target.value }))} required />}

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Event Date" type="date" value={form.eventDate} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm(prev => ({ ...prev, eventDate: e.target.value }))} required />
          <FormField label="Capacity" type="number" value={form.capacity} onChange={(e: ChangeEvent<HTMLInputElement>) => setForm(prev => ({ ...prev, capacity: e.target.value }))} required />
        </div>

        <Button type="submit" className="w-full">Create Event</Button>
      </form>
    </CardContent>
  </Card>
);

const RegistrationList = ({ events }: { events: Event[] }) => (
  <Card>
    <CardHeader><CardTitle>Event Registrations</CardTitle></CardHeader>
    <CardContent>
      {events.map((event) => (
        <Dialog key={event.id}>
          <DialogTrigger asChild>
            <div className="p-3 border rounded cursor-pointer hover:bg-accent/5 flex justify-between">
              <span>{event.title}</span>
              <span className="text-sm text-muted-foreground">{event.current_registrations} registered</span>
            </div>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{event.title} Registrations</DialogTitle></DialogHeader>
            {mockRegistrations[event.id]?.map((r) => (
              <div key={r.id} className="flex justify-between p-2 border-b last:border-0">
                <span>{r.name}</span>
                <span className="text-sm text-muted-foreground">{new Date(r.registrationDate).toLocaleDateString()}</span>
              </div>
            ))}
          </DialogContent>
        </Dialog>
      ))}
    </CardContent>
  </Card>
);

const ReportSection = ({ events }: { events: Event[] }) => {
  const completedEvents = events.filter((e) => e.status === "completed");
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <BarChart3 className="h-5 w-5" />
          <span>Event Reports</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {completedEvents.length ? completedEvents.map(event => {
          const feedback = mockFeedback[event.id] || [];
          const avg = feedback.length ? feedback.reduce((a, b) => a + b.rating, 0) / feedback.length : 0;
          return (
            <div key={event.id} className="border p-3 rounded">
              <h4 className="font-medium">{event.title}</h4>
              <p className="text-sm text-muted-foreground">Participants: {event.current_registrations}</p>
              <p className="text-sm text-muted-foreground">Average Rating: {avg.toFixed(1)} ⭐</p>
            </div>
          );
        }) : <p className="text-center text-muted-foreground">No completed events yet.</p>}
      </CardContent>
    </Card>
  );
};

const FormField = ({ label, ...props }: { label: string; [key: string]: any }) => (
  <div>
    <Label>{label}</Label>
    <Input {...props} />
  </div>
);

const SelectField = ({
  label,
  value,
  onValueChange,
  items,
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  items: string[];
}) => (
  <div>
    <Label>{label}</Label>
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger>
        <SelectValue placeholder={`Select ${label.toLowerCase()}`} />
      </SelectTrigger>
      <SelectContent>
        {items.map(item => (
          <SelectItem key={item} value={item}>{item.charAt(0).toUpperCase() + item.slice(1)}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);
