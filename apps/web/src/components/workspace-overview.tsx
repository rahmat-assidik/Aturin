import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  FileText,
  FolderKanban,
  Kanban,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  UsersRound,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AturinWordmark } from "@/components/aturin-wordmark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type WorkspaceUser = {
  name?: string | null;
  email: string;
  image?: string | null;
};

type WorkspaceOverviewProps = {
  user: WorkspaceUser;
  message: string | null;
  signingOut: boolean;
  onSignOut: () => void;
};

type ViewId =
  | "overview"
  | "projects"
  | "tasks"
  | "calendar"
  | "kanban"
  | "team"
  | "documents"
  | "activity"
  | "reports"
  | "settings";

const navigation = [
  {
    id: "overview",
    label: "Ringkasan",
    icon: LayoutDashboard,
    description: "Status area kerja Aturin.",
    group: "Ruang kerja",
  },
  {
    id: "projects",
    label: "Proyek",
    icon: FolderKanban,
    description: "Rencanakan proyek dan pantau progres.",
    group: "Manajemen proyek",
  },
  {
    id: "tasks",
    label: "Tugas saya",
    icon: CheckSquare,
    description: "Kelola tugas dan tenggat.",
    group: "Manajemen proyek",
  },
  {
    id: "calendar",
    label: "Kalender",
    icon: CalendarDays,
    description: "Lihat jadwal dan tenggat proyek.",
    group: "Manajemen proyek",
  },
  {
    id: "kanban",
    label: "Papan Kanban",
    icon: Kanban,
    description: "Pantau alur tugas dalam papan Kanban.",
    group: "Manajemen proyek",
  },
  {
    id: "team",
    label: "Tim",
    icon: UsersRound,
    description: "Atur anggota dan kolaborasi.",
    group: "Kolaborasi",
  },
  {
    id: "documents",
    label: "Dokumen",
    icon: FileText,
    description: "Kelola dokumen dan lampiran proyek.",
    group: "Kolaborasi",
  },
  {
    id: "activity",
    label: "Aktivitas",
    icon: Activity,
    description: "Tinjau perubahan terbaru pada proyek.",
    group: "Kolaborasi",
  },
  {
    id: "reports",
    label: "Laporan",
    icon: BarChart3,
    description: "Tinjau progres dan beban kerja proyek.",
    group: "Analisis",
  },
  {
    id: "settings",
    label: "Pengaturan",
    icon: Settings,
    description: "Atur preferensi ruang kerja.",
    group: "Administrasi",
  },
] as const;

const workAreas = navigation.filter(
  (area) =>
    area.id === "projects" || area.id === "tasks" || area.id === "team",
);
type NavigationItem = (typeof navigation)[number];
type NavigationGroup = {
  label: string;
  items: NavigationItem[];
};

function initials(user: WorkspaceUser) {
  const name = user.name?.trim();
  return name ? name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase();
}

function WorkspaceSidebar({
  activeView,
  visibleNavigationGroups,
  onSelectView,
}: {
  activeView: ViewId;
  visibleNavigationGroups: readonly NavigationGroup[];
  onSelectView: (view: ViewId) => void;
}) {
  const { isMobile, open, setOpen, setOpenMobile } = useSidebar();

  return (
    <Sidebar
      collapsible="icon"
      className="top-14 h-[calc(100svh-3.5rem)] group-data-[side=left]:border-r-0"
    >
      <SidebarHeader className="gap-3 px-4 pt-px pb-2.5 group-data-[collapsible=icon]:p-2">
        <div className="flex min-w-0 items-center justify-start gap-2 rounded-md border border-sidebar-border bg-background px-3 py-[9px] group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-1">
          <span className="grid size-8 shrink-0 place-items-center rounded-sm bg-primary text-sm font-bold text-primary-foreground">
            A
          </span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block truncate text-sm font-medium">Aturin</span>
            <span className="block truncate text-xs text-muted-foreground">
              Ruang kerja
            </span>
          </span>
        </div>
        <Button
          type="button"
          className="w-full justify-start group-data-[collapsible=icon]:justify-center"
          onClick={() => {
            onSelectView("projects");
            setOpenMobile(false);
          }}
          aria-label="Buka proyek"
        >
          <FolderKanban aria-hidden="true" />
          <span className="group-data-[collapsible=icon]:hidden">Buka proyek</span>
        </Button>
      </SidebarHeader>

      <SidebarContent>
        {visibleNavigationGroups.map((group) => (
          <SidebarGroup className="px-4 py-1.5" key={group.label}>
            <SidebarGroupLabel className="h-6 px-3.5 text-xs font-medium tracking-wide text-muted-foreground">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={activeView === item.id}
                        aria-current={
                          activeView === item.id ? "page" : undefined
                        }
                        onClick={() => {
                          onSelectView(item.id);
                          setOpenMobile(false);
                        }}
                      >
                        <Icon aria-hidden="true" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
        {visibleNavigationGroups.length === 0 && (
          <p className="px-6 py-2 text-xs text-muted-foreground">
            Tidak ada menu yang cocok.
          </p>
        )}
      </SidebarContent>

      <SidebarFooter className="p-3">
        <Separator />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="justify-start gap-2 px-2 text-sidebar-foreground group-data-[collapsible=icon]:justify-center"
          onClick={() => {
            if (isMobile) {
              setOpenMobile(false);
            } else {
              setOpen(!open);
            }
          }}
          aria-label={
            isMobile
              ? "Tutup navigasi"
              : open
                ? "Ciutkan navigasi"
                : "Tampilkan navigasi"
          }
        >
          {open ? (
            <PanelLeftClose aria-hidden="true" />
          ) : (
            <PanelLeftOpen aria-hidden="true" />
          )}
          <span className="group-data-[collapsible=icon]:hidden">Ciutkan menu</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}

export default function WorkspaceOverview({
  user,
  message,
  signingOut,
  onSignOut,
}: WorkspaceOverviewProps) {
  const [activeView, setActiveView] = useState<ViewId>("overview");
  const [search, setSearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const normalizedSearch = search.trim().toLocaleLowerCase();

  const visibleNavigation = useMemo(
    () =>
      navigation.filter((item) =>
        `${item.group} ${item.label} ${item.description}`
          .toLocaleLowerCase()
          .includes(normalizedSearch),
      ),
    [normalizedSearch],
  );
  const visibleNavigationGroups = useMemo(() => {
    const groups = new Map<string, NavigationItem[]>();
    for (const item of visibleNavigation) {
      const items = groups.get(item.group) ?? [];
      items.push(item);
      groups.set(item.group, items);
    }

    return Array.from(groups, ([label, items]) => ({ label, items }));
  }, [visibleNavigation]);
  const visibleAreas = useMemo(
    () =>
      workAreas.filter((area) =>
        `${area.label} ${area.description}`
          .toLocaleLowerCase()
          .includes(normalizedSearch),
      ),
    [normalizedSearch],
  );

  const currentView = navigation.find((item) => item.id === activeView);
  const CurrentIcon = currentView?.icon;
  const displayName = user.name?.trim() || user.email;

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <SidebarProvider className="min-h-svh">
      <WorkspaceSidebar
        activeView={activeView}
        visibleNavigationGroups={visibleNavigationGroups}
        onSelectView={setActiveView}
      />

      <SidebarInset className="min-w-0 pt-14">
        <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center bg-sidebar px-4">
          <div className="flex shrink-0 items-center gap-2 md:w-[220px]">
            <SidebarTrigger
              aria-label="Buka navigasi"
              className="md:hidden"
            />
            <a
              href="/"
              className="flex h-8 items-center"
              aria-label="Aturin"
            >
              <AturinWordmark />
            </a>
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-3 lg:pl-[clamp(0px,16.6vw,243px)]">
            <div className="relative min-w-0 max-w-[250px] flex-1">
              <label htmlFor="workspace-search" className="sr-only">
                Cari menu atau area kerja
              </label>
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                ref={searchInputRef}
                id="workspace-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari menu..."
                className="h-7 border-border bg-background pr-14 pl-8 text-[14px] leading-[22px] font-normal shadow-none focus-visible:bg-background"
              />
              <kbd className="pointer-events-none absolute top-1/2 right-2 hidden -translate-y-1/2 items-center gap-1 sm:inline-flex">
                <span className="rounded border border-border bg-muted/60 px-1 py-px text-[10px] leading-3 text-muted-foreground">
                  Ctrl
                </span>
                <span className="rounded border border-border bg-muted/60 px-1 py-px text-[10px] leading-3 text-muted-foreground">
                  K
                </span>
              </kbd>
            </div>

            <div className="ml-auto">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    className="group h-8 gap-2.5 rounded-full px-2.5 text-foreground hover:bg-background/70 aria-expanded:bg-background"
                    aria-label={`Menu akun ${displayName}`}
                  >
                    <Avatar size="sm">
                      <AvatarFallback className="bg-background text-foreground">
                        {initials(user)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden max-w-36 truncate text-sm font-semibold sm:inline">
                      {displayName}
                    </span>
                    <ChevronDown
                      className="size-3.5 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
                      aria-hidden="true"
                    />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60">
                  <DropdownMenuLabel className="font-normal">
                    <span className="block truncate text-sm font-medium">
                      {displayName}
                    </span>
                    <span className="mt-1 block truncate text-xs text-muted-foreground">
                      {user.email}
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={onSignOut} disabled={signingOut}>
                    <LogOut aria-hidden="true" />
                    Keluar
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <div
          className={`grid min-w-0 flex-1 rounded-md border border-border bg-background ${
            activeView === "overview"
              ? "xl:grid-cols-[minmax(0,1fr)_320px]"
              : ""
          }`}
        >
          <section className="min-w-0 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mb-3">
              <h1 className="text-2xl font-semibold tracking-tight">
                {currentView?.label}
              </h1>
            </div>
            <Breadcrumb className="mb-6">
              <BreadcrumbList>
                <BreadcrumbItem>Aturin</BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Ruang kerja</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {message && (
              <div
                className="mb-5 rounded-md border border-destructive/25 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
                role="alert"
              >
                {message}
              </div>
            )}

            {activeView === "overview" ? (
              <section aria-labelledby="workspace-areas-title">
                <div className="mb-3">
                  <h2
                    id="workspace-areas-title"
                    className="text-base font-medium tracking-tight"
                  >
                    Area kerja
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Fitur inti Aturin dan ketersediaannya.
                  </p>
                </div>
                <div className="overflow-hidden rounded-md border bg-background">
                  <Table>
                    <TableHeader className="bg-muted/70">
                      <TableRow className="hover:bg-muted/70">
                        <TableHead className="w-[30%] pl-5">Area</TableHead>
                        <TableHead>Keterangan</TableHead>
                        <TableHead className="w-[150px]">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {visibleAreas.map((area) => {
                        const Icon = area.icon;
                        return (
                          <TableRow key={area.id}>
                            <TableCell className="pl-5 font-normal">
                              <span className="flex items-center gap-2.5">
                                <span className="grid size-7 shrink-0 place-items-center rounded-sm bg-muted text-muted-foreground">
                                  <Icon className="size-4" aria-hidden="true" />
                                </span>
                                {area.label}
                              </span>
                            </TableCell>
                            <TableCell className="whitespace-normal text-muted-foreground">
                              {area.description}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="rounded-sm font-normal text-muted-foreground"
                              >
                                Belum tersedia
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                      {visibleAreas.length === 0 && (
                        <TableRow>
                          <TableCell
                            colSpan={3}
                            className="h-24 text-center text-muted-foreground"
                          >
                            Tidak ada area kerja yang cocok dengan pencarian.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </section>
            ) : (
              <section
                className="rounded-md border bg-background px-5 py-10 text-center sm:px-8"
                aria-labelledby="empty-area-title"
              >
                <div className="mx-auto grid size-10 place-items-center rounded-md bg-muted text-muted-foreground">
                  {CurrentIcon && (
                    <CurrentIcon className="size-5" aria-hidden="true" />
                  )}
                </div>
                <h2
                  id="empty-area-title"
                  className="mt-4 text-base font-medium tracking-tight"
                >
                  {currentView?.label} belum tersedia
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-5 text-muted-foreground">
                  {currentView?.description} Bagian ini akan menampilkan data
                  setelah fitur terkait tersedia.
                </p>
              </section>
            )}
          </section>

          {activeView === "overview" && (
            <aside
              aria-label="Rincian ruang kerja"
              className="hidden xl:block xl:pr-9 xl:pt-6"
            >
              <Button
                type="button"
                variant="primary"
                className="mb-10 w-full justify-between"
                onClick={() => setActiveView("projects")}
              >
                <span className="inline-flex items-center gap-2">
                  <FolderKanban aria-hidden="true" />
                  Kelola proyek
                </span>
                <ArrowUpRight aria-hidden="true" />
              </Button>

              <section className="border-y border-border px-3 py-4">
                <h2 className="text-sm font-semibold">Akun</h2>
                <div className="mt-4 flex min-w-0 items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{initials(user)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{displayName}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>
              </section>

              <section className="border-b border-border px-3 py-4">
                <h2 className="text-sm font-semibold">Ruang kerja</h2>
                <dl className="mt-3 space-y-3 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Nama</dt>
                    <dd className="text-right font-medium">Aturin</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Fokus</dt>
                    <dd className="text-right font-medium">Manajemen proyek</dd>
                  </div>
                </dl>
              </section>

              <section className="px-3 py-4">
                <h2 className="text-sm font-semibold">Autentikasi</h2>
                <dl className="mt-3 space-y-3 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Layanan</dt>
                    <dd className="font-medium">Neon Auth</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Sesi</dt>
                    <dd className="font-medium">Aktif</dd>
                  </div>
                </dl>
              </section>
            </aside>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
