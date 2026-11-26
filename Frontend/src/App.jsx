import React, { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Droplet,
  Activity,
  MapPinned,
  ClipboardList,
  Hospital,
  Bell,
  BrainCircuit,
  Settings,
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Plus,
  Filter,
  Download,
  RefreshCw,
  TrendingUp,
  Users,
  Package,
  HeartPulse,
  MapPin,
  Phone,
  CalendarDays,
  ShieldCheck,
  Zap,
  Eye,
  ArrowRight,
  Sparkles,
  CircleAlert,
  ChartNoAxesCombined,
  Navigation,
  Syringe,
  Building2,
  ThermometerSun,
  CalendarClock,
  MoreHorizontal,
  Check,
  XCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const initialInventory = [
  {
    group: "A+",
    units: 124,
    status: "Healthy",
    threshold: 50,
    expiry: "2026-12-08",
  },
  {
    group: "A-",
    units: 32,
    status: "Low",
    threshold: 40,
    expiry: "2026-12-02",
  },
  {
    group: "B+",
    units: 86,
    status: "Healthy",
    threshold: 45,
    expiry: "2026-12-11",
  },
  {
    group: "B-",
    units: 18,
    status: "Critical",
    threshold: 30,
    expiry: "2026-11-29",
  },
  {
    group: "AB+",
    units: 43,
    status: "Healthy",
    threshold: 25,
    expiry: "2026-12-06",
  },
  {
    group: "AB-",
    units: 12,
    status: "Critical",
    threshold: 20,
    expiry: "2026-11-28",
  },
  {
    group: "O+",
    units: 105,
    status: "Healthy",
    threshold: 50,
    expiry: "2026-12-12",
  },
  {
    group: "O-",
    units: 21,
    status: "Low",
    threshold: 35,
    expiry: "2026-12-01",
  },
];

const initialRequests = [
  {
    id: "REQ-1042",
    hospital: "Apollo Hospital",
    group: "O-",
    units: 4,
    urgency: "Critical",
    time: "10 min ago",
    status: "Pending",
  },
  {
    id: "REQ-1041",
    hospital: "AIIMS Patna",
    group: "B+",
    units: 6,
    urgency: "High",
    time: "32 min ago",
    status: "Processing",
  },
  {
    id: "REQ-1040",
    hospital: "Paras HMRI",
    group: "A-",
    units: 3,
    urgency: "Medium",
    time: "1 hour ago",
    status: "Approved",
  },
  {
    id: "REQ-1039",
    hospital: "Ruban Hospital",
    group: "AB+",
    units: 2,
    urgency: "High",
    time: "2 hours ago",
    status: "Pending",
  },
  {
    id: "REQ-1038",
    hospital: "Mediversal Hospital",
    group: "O+",
    units: 5,
    urgency: "Medium",
    time: "3 hours ago",
    status: "Completed",
  },
];

const hospitals = [
  {
    name: "AIIMS Patna",
    city: "Patna",
    units: 156,
    requests: 12,
    status: "Online",
    lat: "25.61° N",
  },
  {
    name: "Apollo Hospital",
    city: "Patna",
    units: 98,
    requests: 8,
    status: "Online",
    lat: "25.60° N",
  },
  {
    name: "Paras HMRI",
    city: "Patna",
    units: 72,
    requests: 5,
    status: "Online",
    lat: "25.62° N",
  },
  {
    name: "Ruban Hospital",
    city: "Patna",
    units: 45,
    requests: 9,
    status: "Limited",
    lat: "25.59° N",
  },
  {
    name: "Mediversal Hospital",
    city: "Patna",
    units: 83,
    requests: 4,
    status: "Online",
    lat: "25.63° N",
  },
];

const demandData = [
  { day: "Mon", demand: 120, supply: 145 },
  { day: "Tue", demand: 145, supply: 135 },
  { day: "Wed", demand: 110, supply: 150 },
  { day: "Thu", demand: 170, supply: 140 },
  { day: "Fri", demand: 155, supply: 160 },
  { day: "Sat", demand: 190, supply: 150 },
  { day: "Sun", demand: 165, supply: 175 },
];

const forecastData = [
  { day: "Today", actual: 165, forecast: 165 },
  { day: "Tomorrow", actual: null, forecast: 185 },
  { day: "Day 3", actual: null, forecast: 210 },
  { day: "Day 4", actual: null, forecast: 195 },
  { day: "Day 5", actual: null, forecast: 230 },
  { day: "Day 6", actual: null, forecast: 205 },
  { day: "Day 7", actual: null, forecast: 245 },
];

const navGroups = [
  {
    label: "OVERVIEW",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      {
        id: "predictions",
        label: "AI Predictions",
        icon: BrainCircuit,
        tag: "AI",
      },
      { id: "network", label: "Network Map", icon: MapPinned },
    ],
  },
  {
    label: "MANAGEMENT",
    items: [
      { id: "inventory", label: "Blood Inventory", icon: Droplet },
      { id: "requests", label: "Blood Requests", icon: ClipboardList },
      { id: "hospitals", label: "Hospitals", icon: Hospital },
    ],
  },
  {
    label: "INTELLIGENCE",
    items: [
      { id: "alerts", label: "Alerts & Notifications", icon: Bell },
      { id: "insights", label: "AI Insights", icon: Sparkles },
    ],
  },
];

const colors = [
  "#C83E4D",
  "#E58C5B",
  "#E9BD6D",
  "#759C8A",
  "#7996C1",
  "#A78BC4",
  "#D47791",
  "#779DAA",
];

function Badge({ children, type = "neutral" }) {
  const styles = {
    Healthy: "bg-emerald-50 text-emerald-700",
    Online: "bg-emerald-50 text-emerald-700",
    Approved: "bg-emerald-50 text-emerald-700",
    Completed: "bg-emerald-50 text-emerald-700",
    Low: "bg-amber-50 text-amber-700",
    Medium: "bg-amber-50 text-amber-700",
    Processing: "bg-blue-50 text-blue-700",
    Limited: "bg-amber-50 text-amber-700",
    High: "bg-orange-50 text-orange-700",
    Critical: "bg-red-50 text-red-700",
    Pending: "bg-violet-50 text-violet-700",
    neutral: "bg-slate-100 text-slate-600",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${styles[children] || styles[type] || styles.neutral}`}
    >
      {children}
    </span>
  );
}

function StatCard({ title, value, change, icon: Icon, color, trend, detail }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs">
        <span
          className={`flex items-center gap-1 font-semibold ${trend === "down" ? "text-red-600" : "text-emerald-600"}`}
        >
          {trend === "down" ? (
            <ArrowDownRight size={14} />
          ) : (
            <ArrowUpRight size={14} />
          )}
          {change}
        </span>
        <span className="text-slate-400">{detail}</span>
      </div>
    </div>
  );
}

function SectionTitle({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

function EmptyState({ text }) {
  return <div className="p-10 text-center text-sm text-slate-400">{text}</div>;
}

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [inventory, setInventory] = useState(initialInventory);
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showStockModal, setShowStockModal] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [newRequest, setNewRequest] = useState({
    hospital: "AIIMS Patna",
    group: "O+",
    units: 2,
    urgency: "High",
  });
  const [newStock, setNewStock] = useState({ group: "O+", units: 10 });
  const [settings, setSettings] = useState({
    lowStock: true,
    criticalAlerts: true,
    emailAlerts: false,
  });

  const totalUnits = inventory.reduce((sum, item) => sum + item.units, 0);
  const criticalCount = inventory.filter(
    (item) => item.status === "Critical",
  ).length;
  const pendingCount = requests.filter(
    (item) => item.status === "Pending",
  ).length;

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2800);
  };

  const changePage = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
    setSearch("");
    setFilter("All");
  };

  const addRequest = (e) => {
    e.preventDefault();
    const request = {
      id: `REQ-${1043 + requests.length - initialRequests.length}`,
      hospital: newRequest.hospital,
      group: newRequest.group,
      units: Number(newRequest.units),
      urgency: newRequest.urgency,
      time: "Just now",
      status: "Pending",
    };
    setRequests((prev) => [request, ...prev]);
    setShowRequestModal(false);
    notify("Blood request created successfully");
  };

  const addStock = (e) => {
    e.preventDefault();
    setInventory((prev) =>
      prev.map((item) =>
        item.group === newStock.group
          ? { ...item, units: item.units + Number(newStock.units) }
          : item,
      ),
    );
    setShowStockModal(false);
    notify(`${newStock.units} units added to ${newStock.group} inventory`);
  };

  const updateRequest = (id, status) => {
    setRequests((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    );
    notify(`Request ${id} marked ${status.toLowerCase()}`);
  };

  const filteredInventory = useMemo(
    () =>
      inventory.filter(
        (item) =>
          item.group.toLowerCase().includes(search.toLowerCase()) &&
          (filter === "All" || item.status === filter),
      ),
    [inventory, search, filter],
  );

  const filteredRequests = useMemo(
    () =>
      requests.filter(
        (item) =>
          `${item.id} ${item.hospital} ${item.group}`
            .toLowerCase()
            .includes(search.toLowerCase()) &&
          (filter === "All" ||
            item.status === filter ||
            item.urgency === filter),
      ),
    [requests, search, filter],
  );

  const pageNames = {
    dashboard: "Dashboard",
    inventory: "Blood Inventory",
    predictions: "AI Predictions",
    network: "Network Map",
    requests: "Blood Requests",
    hospitals: "Hospital Network",
    alerts: "Alerts & Notifications",
    insights: "AI Insights",
    settings: "Settings",
  };

  const Header = () => (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={21} />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            {pageNames[activePage]}
          </h1>
          <p className="hidden text-xs text-slate-400 sm:block">
            HemoNexus / {pageNames[activePage]}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
          Network operational
        </div>
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
          >
            <Bell size={19} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>
          {notificationsOpen && (
            <div className="absolute right-0 top-12 z-50 w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
              <p className="font-semibold text-slate-900">Notifications</p>
              <div className="mt-3 space-y-3 text-sm">
                <p className="flex gap-2 text-red-600">
                  <AlertTriangle size={16} /> B- blood stock is critical.
                </p>
                <p className="flex gap-2 text-amber-600">
                  <Clock size={16} /> 2 requests awaiting approval.
                </p>
                <p className="flex gap-2 text-blue-600">
                  <Activity size={16} /> Demand forecast updated.
                </p>
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-700">
            HN
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Network Admin
            </p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
          <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
        </div>
      </div>
    </header>
  );

  const Dashboard = () => (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Good morning, Admin <span>👋</span>
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Here is what's happening across your blood network today.
          </p>
        </div>
        <button
          onClick={() => notify("Dashboard data refreshed")}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={15} /> Refresh data
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Blood Units"
          value={totalUnits.toLocaleString()}
          change="+8.2%"
          detail="vs last week"
          icon={Droplet}
          color="bg-rose-50 text-rose-600"
        />
        <StatCard
          title="Connected Hospitals"
          value="24"
          change="+3"
          detail="this month"
          icon={Hospital}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Critical Blood Groups"
          value={criticalCount}
          change="Needs attention"
          detail="below threshold"
          icon={AlertTriangle}
          color="bg-amber-50 text-amber-600"
          trend="down"
        />
        <StatCard
          title="Pending Requests"
          value={pendingCount}
          change="Active requests"
          detail="across network"
          icon={ClipboardList}
          color="bg-violet-50 text-violet-600"
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Blood Demand vs Supply
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Weekly network performance · Units
              </p>
            </div>
            <span className="rounded-lg bg-slate-50 px-3 py-1.5 text-xs text-slate-500">
              Last 7 days
            </span>
          </div>
          <div className="h-[270px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={demandData}>
                <defs>
                  <linearGradient id="demandFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D64D5D" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#D64D5D" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="supplyFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4D9A82" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#4D9A82" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#edf0f4"
                  vertical={false}
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="demand"
                  name="Demand"
                  stroke="#D64D5D"
                  strokeWidth={2.5}
                  fill="url(#demandFill)"
                />
                <Area
                  type="monotone"
                  dataKey="supply"
                  name="Supply"
                  stroke="#4D9A82"
                  strokeWidth={2.5}
                  fill="url(#supplyFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex gap-5 text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-500"></span>Demand
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-600"></span>
              Supply
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-bold text-slate-900">Inventory by Blood Group</h3>
          <p className="mt-1 text-xs text-slate-400">Current available units</p>
          <div className="h-[225px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={inventory}
                  dataKey="units"
                  nameKey="group"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={3}
                >
                  {inventory.map((item, i) => (
                    <Cell key={item.group} fill={colors[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {inventory.map((item, i) => (
              <div
                key={item.group}
                className="flex items-center justify-between text-xs"
              >
                <span className="flex items-center gap-2 text-slate-500">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: colors[i] }}
                  ></span>
                  {item.group}
                </span>
                <strong className="text-slate-800">{item.units}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Recent Blood Requests
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Latest requests from connected hospitals
              </p>
            </div>
            <button
              onClick={() => changePage("requests")}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700"
            >
              View all <ArrowRight size={13} className="inline" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[530px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-400">
                  <th className="pb-3 font-medium">Hospital</th>
                  <th className="pb-3 font-medium">Blood</th>
                  <th className="pb-3 font-medium">Units</th>
                  <th className="pb-3 font-medium">Urgency</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {requests.slice(0, 4).map((req) => (
                  <tr
                    key={req.id}
                    className="border-b border-slate-50 last:border-0"
                  >
                    <td className="py-3 font-medium text-slate-700">
                      {req.hospital}
                    </td>
                    <td className="py-3">
                      <span className="rounded-md bg-rose-50 px-2 py-1 font-bold text-rose-600">
                        {req.group}
                      </span>
                    </td>
                    <td className="py-3 text-slate-600">{req.units}</td>
                    <td className="py-3">
                      <Badge>{req.urgency}</Badge>
                    </td>
                    <td className="py-3">
                      <Badge>{req.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="rounded-2xl border border-red-100 bg-red-50/60 p-5 xl:col-span-2">
          <div className="flex items-center gap-2 text-red-700">
            <AlertTriangle size={18} />
            <h3 className="font-bold">Critical Alerts</h3>
          </div>
          <div className="mt-4 space-y-4">
            {inventory
              .filter(
                (item) => item.status === "Critical" || item.status === "Low",
              )
              .map((item) => (
                <div
                  key={item.group}
                  className="flex items-start gap-3 border-b border-red-100 pb-3 last:border-0 last:pb-0"
                >
                  <div className="rounded-lg bg-white p-2 text-red-600">
                    <Droplet size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.group} blood{" "}
                      {item.status === "Critical"
                        ? "critically low"
                        : "running low"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.units} units remaining · Threshold {item.threshold}
                    </p>
                  </div>
                  <Badge>{item.status}</Badge>
                </div>
              ))}
          </div>
          <button
            onClick={() => changePage("alerts")}
            className="mt-4 text-xs font-semibold text-red-700"
          >
            View all alerts <ArrowRight size={13} className="inline" />
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#8F2538] to-[#C94C5A] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-white/15 p-3">
              <BrainCircuit size={25} />
            </div>
            <div>
              <p className="text-sm font-semibold text-rose-100">
                HEMONEXUS INTELLIGENCE
              </p>
              <h3 className="mt-1 text-xl font-bold">
                Prevent shortages before they happen.
              </h3>
              <p className="mt-1 text-sm text-rose-100">
                Explore demand forecasts and network recommendations.
              </p>
            </div>
          </div>
          <button
            onClick={() => changePage("predictions")}
            className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-rose-700 hover:bg-rose-50"
          >
            Explore predictions <ArrowRight size={15} className="ml-2 inline" />
          </button>
        </div>
      </div>
    </>
  );

  const InventoryPage = () => (
    <>
      <SectionTitle
        title="Blood Inventory Management"
        description="Monitor blood stock levels, expiry dates and availability across the network."
        action={
          <button
            onClick={() => setShowStockModal(true)}
            className="rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
          >
            <Plus size={16} className="mr-2 inline" />
            Add stock
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Total units"
          value={totalUnits}
          change="All groups"
          detail="network stock"
          icon={Package}
          color="bg-rose-50 text-rose-600"
        />
        <StatCard
          title="Critical groups"
          value={criticalCount}
          change="Immediate action"
          detail="required"
          icon={AlertTriangle}
          color="bg-red-50 text-red-600"
          trend="down"
        />
        <StatCard
          title="Blood groups"
          value="8"
          change="All tracked"
          detail="types"
          icon={Droplet}
          color="bg-blue-50 text-blue-600"
        />
      </div>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-wrap gap-3">
          <div className="relative min-w-[200px] flex-1">
            <Search
              className="absolute left-3 top-2.5 text-slate-400"
              size={17}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search blood group..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-rose-400"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none"
          >
            <option>All</option>
            <option>Healthy</option>
            <option>Low</option>
            <option>Critical</option>
          </select>
          <button
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"
          >
            <Filter size={15} className="mr-1 inline" />
            Reset
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filteredInventory.map((item) => (
            <div
              key={item.group}
              className="rounded-xl border border-slate-200 p-4 transition hover:border-rose-200 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-lg font-bold text-rose-600">
                  {item.group}
                </span>
                <Badge>{item.status}</Badge>
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {item.units}
              </p>
              <p className="text-xs text-slate-400">Available units</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${item.status === "Critical" ? "bg-red-500" : item.status === "Low" ? "bg-amber-500" : "bg-emerald-500"}`}
                  style={{
                    width: `${Math.min((item.units / (item.threshold * 2)) * 100, 100)}%`,
                  }}
                ></div>
              </div>
              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>Threshold: {item.threshold}</span>
                <span>Expiry: {item.expiry}</span>
              </div>
            </div>
          ))}
        </div>
        {filteredInventory.length === 0 && (
          <EmptyState text="No matching blood groups found." />
        )}
      </div>
    </>
  );

  const PredictionsPage = () => (
    <>
      <SectionTitle
        title="AI-Powered Shortage Predictions"
        description="Forecast potential blood shortages using illustrative demand and inventory data."
        action={
          <button
            onClick={() => notify("Demo forecast refreshed")}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm"
          >
            <RefreshCw size={15} className="mr-2 inline" />
            Refresh forecast
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Predicted shortages"
          value="3"
          change="Next 7 days"
          detail="illustrative forecast"
          icon={AlertTriangle}
          color="bg-red-50 text-red-600"
          trend="down"
        />
        <StatCard
          title="Forecast accuracy"
          value="94.2%"
          change="Demo metric"
          detail="sample model output"
          icon={ChartNoAxesCombined}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Recommended transfers"
          value="8"
          change="Network actions"
          detail="suggested"
          icon={Activity}
          color="bg-emerald-50 text-emerald-600"
        />
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <h3 className="font-bold text-slate-900">7-Day Demand Forecast</h3>
          <p className="mt-1 text-xs text-slate-400">
            Illustrative prediction, not a live Gemini model result
          </p>
          <div className="mt-5 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={forecastData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#edf0f4"
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                />
                <Tooltip />
                <Bar
                  dataKey="forecast"
                  name="Forecast demand"
                  fill="#C94C5A"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="font-bold text-slate-900">Shortage Risk Assessment</h3>
          <p className="mt-1 text-xs text-slate-400">
            Current illustrative risk levels
          </p>
          <div className="mt-5 space-y-5">
            {[
              { group: "B-", risk: 92, level: "Critical" },
              { group: "AB-", risk: 86, level: "Critical" },
              { group: "O-", risk: 68, level: "High" },
              { group: "A-", risk: 52, level: "Medium" },
            ].map((item) => (
              <div key={item.group}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-semibold text-slate-700">
                    {item.group}
                  </span>
                  <Badge>{item.level}</Badge>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-rose-500"
                    style={{ width: `${item.risk}%` }}
                  ></div>
                </div>
                <p className="mt-1 text-right text-xs text-slate-400">
                  {item.risk}% risk score
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex gap-3">
          <Sparkles className="text-amber-700" size={22} />
          <div>
            <h3 className="font-bold text-amber-900">AI Recommendation</h3>
            <p className="mt-1 text-sm leading-6 text-amber-800">
              B- and AB- inventory levels are below the configured safety
              threshold. Consider checking nearby network stock and coordinating
              verified transfers. All recommendations require human review.
            </p>
          </div>
        </div>
      </div>
    </>
  );

  const NetworkPage = () => (
    <>
      <SectionTitle
        title="Hospital Network Map"
        description="Explore connected hospitals and blood bank locations."
      />
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="relative min-h-[450px] overflow-hidden rounded-2xl border border-slate-200 bg-[#eaf0ec] xl:col-span-2">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(45deg, transparent 48%, #b7c9bb 49%, #b7c9bb 51%, transparent 52%), linear-gradient(-45deg, transparent 48%, #b7c9bb 49%, #b7c9bb 51%, transparent 52%)",
              backgroundSize: "60px 60px",
            }}
          ></div>
          <div className="absolute left-[10%] top-[15%] h-40 w-40 rounded-full border border-emerald-300/50 bg-emerald-200/20"></div>
          <div className="absolute bottom-[10%] right-[10%] h-56 w-56 rounded-full border border-emerald-300/50 bg-emerald-200/20"></div>
          <div className="absolute left-[43%] top-[40%] h-32 w-32 rounded-full border border-rose-300/60 bg-rose-200/30"></div>
          <div className="absolute left-[48%] top-[46%] rounded-xl bg-white px-3 py-2 shadow-lg">
            <p className="text-xs font-bold text-slate-800">Patna Network</p>
            <p className="text-[10px] text-slate-500">5 connected hospitals</p>
          </div>
          {[
            { x: "22%", y: "28%", name: "AIIMS Patna" },
            { x: "68%", y: "25%", name: "Apollo Hospital" },
            { x: "72%", y: "68%", name: "Paras HMRI" },
            { x: "25%", y: "72%", name: "Ruban Hospital" },
            { x: "48%", y: "78%", name: "Mediversal" },
          ].map((p, i) => (
            <div
              key={p.name}
              className="group absolute"
              style={{ left: p.x, top: p.y }}
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-rose-600 text-white shadow-lg">
                <Hospital size={15} />
              </div>
              <div className="absolute left-1/2 top-11 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-[10px] text-white group-hover:block">
                {p.name}
              </div>
            </div>
          ))}
          <div className="absolute bottom-4 left-4 rounded-lg bg-white/90 p-3 text-xs text-slate-600 shadow">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-rose-600"></span>
            Connected hospital
          </div>
          <div className="absolute right-4 top-4 rounded-lg bg-white/90 p-3 text-xs text-slate-500 shadow">
            <Navigation size={13} className="mr-1 inline" />
            Illustrative network map
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="font-bold text-slate-900">Network Locations</h3>
          <p className="mt-1 text-xs text-slate-400">Connected facilities</p>
          <div className="mt-4 space-y-4">
            {hospitals.map((h) => (
              <div
                key={h.name}
                className="border-b border-slate-100 pb-3 last:border-0"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-800">
                    {h.name}
                  </p>
                  <Badge>{h.status}</Badge>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  <MapPin size={12} className="mr-1 inline" />
                  {h.city}, Bihar
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {h.units} units · {h.requests} active requests
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const RequestsPage = () => (
    <>
      <SectionTitle
        title="Blood Request Management"
        description="Track emergency blood requests and coordinate fulfilment."
        action={
          <button
            onClick={() => setShowRequestModal(true)}
            className="rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
          >
            <Plus size={16} className="mr-2 inline" />
            New request
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Total requests"
          value={requests.length}
          change="All requests"
          detail="in this demo"
          icon={ClipboardList}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Pending approval"
          value={pendingCount}
          change="Needs review"
          detail="requests"
          icon={Clock}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Completed"
          value={requests.filter((r) => r.status === "Completed").length}
          change="Fulfilled"
          detail="requests"
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />
      </div>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex flex-wrap gap-3">
          <div className="relative min-w-[200px] flex-1">
            <Search
              size={16}
              className="absolute left-3 top-3 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search request, hospital, group..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-rose-400"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>Approved</option>
            <option>Completed</option>
            <option>Critical</option>
            <option>High</option>
            <option>Medium</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400">
                <th className="pb-3">Request ID</th>
                <th className="pb-3">Hospital</th>
                <th className="pb-3">Blood group</th>
                <th className="pb-3">Units</th>
                <th className="pb-3">Urgency</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((req) => (
                <tr
                  key={req.id}
                  className="border-b border-slate-50 last:border-0"
                >
                  <td className="py-4 font-semibold text-slate-700">
                    {req.id}
                    <p className="mt-1 text-xs font-normal text-slate-400">
                      {req.time}
                    </p>
                  </td>
                  <td className="py-4 text-slate-600">{req.hospital}</td>
                  <td className="py-4">
                    <span className="rounded-md bg-rose-50 px-2 py-1 font-bold text-rose-600">
                      {req.group}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600">{req.units}</td>
                  <td className="py-4">
                    <Badge>{req.urgency}</Badge>
                  </td>
                  <td className="py-4">
                    <Badge>{req.status}</Badge>
                  </td>
                  <td className="py-4">
                    {req.status === "Pending" ? (
                      <div className="flex gap-1">
                        <button
                          onClick={() => updateRequest(req.id, "Approved")}
                          title="Approve"
                          className="rounded-lg bg-emerald-50 p-2 text-emerald-600"
                        >
                          <Check size={15} />
                        </button>
                        <button
                          onClick={() => updateRequest(req.id, "Rejected")}
                          title="Reject"
                          className="rounded-lg bg-red-50 p-2 text-red-600"
                        >
                          <X size={15} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">No action</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredRequests.length === 0 && (
            <EmptyState text="No requests match your search." />
          )}
        </div>
      </div>
    </>
  );

  const HospitalsPage = () => (
    <>
      <SectionTitle
        title="Hospital Network"
        description="Monitor participating hospitals and their inventory contribution."
        action={
          <button
            onClick={() =>
              notify(
                "Hospital registration workflow will be connected to the backend later.",
              )
            }
            className="rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Plus size={15} className="mr-2 inline" />
            Add hospital
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Connected hospitals"
          value="24"
          change="Network-wide"
          detail="facilities"
          icon={Hospital}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Available units"
          value={hospitals.reduce((s, h) => s + h.units, 0)}
          change="Listed facilities"
          detail="sample stock"
          icon={Droplet}
          color="bg-rose-50 text-rose-600"
        />
        <StatCard
          title="Active requests"
          value={hospitals.reduce((s, h) => s + h.requests, 0)}
          change="Across listed"
          detail="hospitals"
          icon={Activity}
          color="bg-violet-50 text-violet-600"
        />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {hospitals.map((h, i) => (
          <div
            key={h.name}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Building2 size={21} />
              </div>
              <Badge>{h.status}</Badge>
            </div>
            <h3 className="mt-4 font-bold text-slate-900">{h.name}</h3>
            <p className="mt-1 text-xs text-slate-400">
              <MapPin size={12} className="mr-1 inline" />
              {h.city}, Bihar
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              <div>
                <p className="text-xl font-bold text-slate-900">{h.units}</p>
                <p className="text-xs text-slate-400">Blood units</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">{h.requests}</p>
                <p className="text-xs text-slate-400">Requests</p>
              </div>
            </div>
            <button
              onClick={() => notify(`Showing details for ${h.name}`)}
              className="mt-4 w-full rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              View hospital details{" "}
              <ArrowRight size={13} className="ml-1 inline" />
            </button>
          </div>
        ))}
      </div>
    </>
  );

  const AlertsPage = () => (
    <>
      <SectionTitle
        title="Alerts & Notifications"
        description="Stay informed about critical stock levels, requests and network activity."
      />
      <div className="space-y-3">
        {[
          ...inventory
            .filter((i) => i.status !== "Healthy")
            .map((i) => ({
              title: `${i.group} blood stock ${i.status.toLowerCase()}`,
              detail: `${i.units} units available, safety threshold is ${i.threshold}.`,
              type: i.status,
              time: "Live demo inventory",
            })),
          {
            title: "Emergency request received",
            detail: "Apollo Hospital has requested 4 units of O- blood.",
            type: "Critical",
            time: "10 minutes ago",
          },
          {
            title: "Demand forecast updated",
            detail: "The next 7-day illustrative demand forecast is available.",
            type: "Medium",
            time: "Today",
          },
          {
            title: "New hospital connected",
            detail: "A new hospital has joined the network.",
            type: "Healthy",
            time: "Yesterday",
          },
        ].map((alert, i) => (
          <div
            key={i}
            className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div
              className={`rounded-xl p-3 ${alert.type === "Critical" ? "bg-red-50 text-red-600" : alert.type === "Low" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"}`}
            >
              <AlertTriangle size={19} />
            </div>
            <div className="min-w-[200px] flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-slate-800">{alert.title}</p>
                <Badge>{alert.type}</Badge>
              </div>
              <p className="mt-1 text-sm text-slate-500">{alert.detail}</p>
              <p className="mt-1 text-xs text-slate-400">{alert.time}</p>
            </div>
            <button
              onClick={() => notify("Alert marked as reviewed")}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Mark reviewed
            </button>
          </div>
        ))}
      </div>
    </>
  );

  const InsightsPage = () => (
    <>
      <SectionTitle
        title="AI Insights & Recommendations"
        description="Actionable insights from the sample blood network data."
      />
      <div className="rounded-2xl bg-gradient-to-r from-[#8F2538] to-[#C94C5A] p-6 text-white">
        <div className="flex items-center gap-3">
          <Sparkles size={23} />
          <span className="text-sm font-bold tracking-wide">
            HEMONEXUS AI ASSISTANT
          </span>
        </div>
        <h2 className="mt-4 text-2xl font-bold">
          Network intelligence overview
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-rose-100">
          The sample inventory shows critical levels for B- and AB- blood
          groups. Prioritise verified availability checks at nearby hospitals
          and review pending emergency requests.
        </p>
        <p className="mt-4 text-xs text-rose-100">
          Demo-generated insights. Gemini integration is not connected in this
          frontend-only version.
        </p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {[
          {
            icon: AlertTriangle,
            title: "Shortage prevention",
            tag: "High priority",
            desc: "B- and AB- are below configured thresholds. Contact network partners to verify availability.",
          },
          {
            icon: Activity,
            title: "Demand pattern",
            tag: "Observation",
            desc: "The sample weekly data shows higher demand on Saturday. Review staffing and collection plans.",
          },
          {
            icon: Package,
            title: "Inventory balancing",
            tag: "Recommendation",
            desc: "Review surplus inventory before initiating transfers. Confirm compatibility and storage conditions.",
          },
          {
            icon: CalendarClock,
            title: "Expiry management",
            tag: "Operational",
            desc: "Check approaching expiry dates and use approved first-expiry-first-out inventory procedures.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
                <item.icon size={20} />
              </div>
              <Badge>{item.tag}</Badge>
            </div>
            <h3 className="mt-4 font-bold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </>
  );

  const SettingsPage = () => (
    <>
      <SectionTitle
        title="Settings"
        description="Manage your demo dashboard preferences and alert configuration."
      />
      <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-bold text-slate-900">Notification preferences</h3>
        <p className="mt-1 text-sm text-slate-400">
          Choose which demo alerts you want to enable.
        </p>
        <div className="mt-5 divide-y divide-slate-100">
          {[
            [
              "lowStock",
              "Low stock notifications",
              "Get notified when inventory falls below its threshold.",
            ],
            [
              "criticalAlerts",
              "Critical shortage alerts",
              "Prioritise alerts for critically low blood groups.",
            ],
            [
              "emailAlerts",
              "Email notifications",
              "Enable email alert preference for future backend integration.",
            ],
          ].map(([key, title, desc]) => (
            <div
              key={key}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div>
                <p className="text-sm font-semibold text-slate-800">{title}</p>
                <p className="mt-1 text-xs text-slate-400">{desc}</p>
              </div>
              <button
                onClick={() =>
                  setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
                }
                className={`relative h-6 w-11 rounded-full transition ${settings[key] ? "bg-rose-600" : "bg-slate-300"}`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${settings[key] ? "left-6" : "left-1"}`}
                ></span>
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => notify("Settings saved for this session")}
          className="mt-5 rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
        >
          Save preferences
        </button>
      </div>
      <div className="mt-5 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-bold text-slate-900">About HemoNexus</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          HemoNexus is a predictive emergency blood shortage network concept
          designed to help hospitals and blood banks monitor inventory, identify
          risks and coordinate verified resource sharing.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge>Frontend Demo</Badge>
          <Badge>React</Badge>
          <Badge>Tailwind CSS</Badge>
          <Badge>Mock Data</Badge>
        </div>
      </div>
    </>
  );

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;
      case "inventory":
        return <InventoryPage />;
      case "predictions":
        return <PredictionsPage />;
      case "network":
        return <NetworkPage />;
      case "requests":
        return <RequestsPage />;
      case "hospitals":
        return <HospitalsPage />;
      case "alerts":
        return <AlertsPage />;
      case "insights":
        return <InsightsPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] font-sans text-slate-800">
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        ></div>
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600 text-white shadow-lg shadow-rose-200">
              <Droplet size={23} fill="white" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                Hemo<span className="text-rose-600">Nexus</span>
              </h2>
              <p className="text-[9px] font-semibold tracking-[0.2em] text-slate-400">
                BLOOD NETWORK INTELLIGENCE
              </p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
          >
            <X size={19} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-6">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-7">
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.16em] text-slate-400">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => changePage(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${activePage === item.id ? "bg-rose-50 text-rose-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}
                  >
                    <item.icon size={18} />
                    <span className="flex-1">{item.label}</span>
                    {item.tag && (
                      <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[9px] font-bold text-rose-700">
                        {item.tag}
                      </span>
                    )}
                    {activePage === item.id && (
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-600"></span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-100 p-4">
          <button
            onClick={() => changePage("settings")}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${activePage === "settings" ? "bg-rose-50 text-rose-700" : "text-slate-500 hover:bg-slate-50"}`}
          >
            <Settings size={18} />
            Settings
          </button>
          <div className="mt-4 rounded-xl bg-slate-50 p-3">
            <div className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-emerald-600" />
              <span className="text-xs font-semibold text-slate-700">
                Network secured
              </span>
            </div>
            <p className="mt-1 text-[10px] text-slate-400">
              HemoNexus Demo · v1.0.0
            </p>
          </div>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[260px]">
        <Header />
        <main className="mx-auto max-w-[1600px] p-4 md:p-8">
          {renderPage()}
        </main>
        <footer className="border-t border-slate-200 bg-white px-6 py-4 text-center text-xs text-slate-400">
          © 2026 HemoNexus · Predictive Emergency Blood Shortage Network ·
          Frontend demonstration only
        </footer>
      </div>

      {showRequestModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-4">
          <form
            onSubmit={addRequest}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                Create blood request
              </h3>
              <button
                type="button"
                onClick={() => setShowRequestModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Hospital
                <select
                  value={newRequest.hospital}
                  onChange={(e) =>
                    setNewRequest({ ...newRequest, hospital: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-rose-400"
                >
                  {hospitals.map((h) => (
                    <option key={h.name}>{h.name}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Blood group
                <select
                  value={newRequest.group}
                  onChange={(e) =>
                    setNewRequest({ ...newRequest, group: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-rose-400"
                >
                  {bloodGroups.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Required units
                <input
                  type="number"
                  min="1"
                  max="100"
                  required
                  value={newRequest.units}
                  onChange={(e) =>
                    setNewRequest({ ...newRequest, units: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-rose-400"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Urgency
                <select
                  value={newRequest.urgency}
                  onChange={(e) =>
                    setNewRequest({ ...newRequest, urgency: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-rose-400"
                >
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                </select>
              </label>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowRequestModal(false)}
                className="flex-1 rounded-lg border border-slate-200 py-3 text-sm font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 rounded-lg bg-rose-600 py-3 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Create request
              </button>
            </div>
          </form>
        </div>
      )}

      {showStockModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-4">
          <form
            onSubmit={addStock}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                Add blood stock
              </h3>
              <button
                type="button"
                onClick={() => setShowStockModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Blood group
                <select
                  value={newStock.group}
                  onChange={(e) =>
                    setNewStock({ ...newStock, group: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-rose-400"
                >
                  {bloodGroups.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Units to add
                <input
                  type="number"
                  min="1"
                  max="500"
                  required
                  value={newStock.units}
                  onChange={(e) =>
                    setNewStock({ ...newStock, units: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 outline-none focus:border-rose-400"
                />
              </label>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowStockModal(false)}
                className="flex-1 rounded-lg border border-slate-200 py-3 text-sm font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 rounded-lg bg-rose-600 py-3 text-sm font-semibold text-white"
              >
                Add stock
              </button>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-[90] flex items-center gap-3 rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={18} className="text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
