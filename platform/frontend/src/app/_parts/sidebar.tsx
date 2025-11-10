"use client";
import { SignedIn, SignedOut, UserButton } from "@daveyplate/better-auth-ui";
import {
  BookOpen,
  Bot,
  Bug,
  DollarSign,
  Github,
  Info,
  LogIn,
  type LucideIcon,
  MessageCircle,
  MessagesSquare,
  Router,
  Settings,
  Slack,
  Star,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ColorModeToggle } from "@/components/color-mode-toggle";
import { DefaultCredentialsWarning } from "@/components/default-credentials-warning";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { useIsAuthenticated } from "@/lib/auth.hook";
import { useGithubStars } from "@/lib/github.query";
import { useOrgTheme } from "@/lib/theme.hook";

interface MenuItem {
  title: string;
  url: string;
  icon: LucideIcon;
  subItems?: MenuItem[];
  customIsActive?: (pathname: string) => boolean;
}

const getNavigationItems = (isAuthenticated: boolean): MenuItem[] => {
  return [
    ...(isAuthenticated
      ? [
          {
            title: "Chat",
            url: "/chat",
            icon: MessageCircle,
          },
          {
            title: "Agents",
            url: "/agents",
            icon: Bot,
          },
          {
            title: "Logs",
            url: "/logs/llm-proxy",
            icon: MessagesSquare,
            customIsActive: (pathname: string) => pathname.startsWith("/logs"),
          },
          {
            title: "Tools",
            url: "/tools/agents-assigned",
            icon: Wrench,
            customIsActive: (pathname: string) => pathname.startsWith("/tools"),
          },
          {
            title: "MCP Registry",
            url: "/mcp-catalog/registry",
            icon: Router,
            customIsActive: (pathname: string) =>
              pathname.startsWith("/mcp-catalog"),
          },
          {
            title: "Settings",
            url: "/settings",
            icon: Settings,
            customIsActive: (pathname: string) =>
              pathname.startsWith("/settings"),
          },
          {
            title: "Cost & Limits",
            url: "/cost",
            icon: DollarSign,
          },
        ]
      : []),
  ];
};

const userItems: MenuItem[] = [
  {
    title: "Sign in",
    url: "/auth/sign-in",
    icon: LogIn,
  },
  // Sign up is disabled - users must use invitation links to join
];

export function AppSidebar() {
  const pathname = usePathname();
  const isAuthenticated = useIsAuthenticated();
  const { data: starCount } = useGithubStars();
  const { logo, isLoadingAppearance } = useOrgTheme() ?? {};

  const logoToShow = logo ? (
    <div className="flex items-center justify-between px-2">
      <div className="flex items-center gap-2">
        <Image src={logo || "/logo.png"} alt="Logo" width={28} height={28} />
        <span className="text-base font-semibold">Archestra.AI</span>
      </div>
      <ColorModeToggle />
    </div>
  ) : (
    <div className="flex items-center justify-between px-2">
      <div className="flex items-center gap-2">
        <Image src="/logo.png" alt="Logo" width={28} height={28} />
        <span className="text-base font-semibold">Archestra.AI</span>
      </div>
      <ColorModeToggle />
    </div>
  );

  return (
    <Sidebar>
      <SidebarHeader className="flex flex-col gap-2">
        {isLoadingAppearance ? <div className="h-[20px]" /> : logoToShow}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="px-4">
          <SidebarGroupContent>
            <SidebarMenu>
              {getNavigationItems(isAuthenticated).map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={
                      item.customIsActive?.(pathname) ??
                      pathname.startsWith(item.url)
                    }
                  >
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                  {item.subItems && (
                    <SidebarMenuSub>
                      {item.subItems.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={subItem.url === pathname}
                          >
                            <Link href={subItem.url}>
                              {subItem.icon && <subItem.icon />}
                              <span>{subItem.title}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SignedIn>
          <SidebarGroup className="mt-auto">
            <SidebarGroupContent>
              <UserButton
                align="center"
                className="w-full bg-transparent hover:bg-transparent text-foreground"
                disableDefaultLinks
              />
            </SidebarGroupContent>
          </SidebarGroup>
        </SignedIn>
        <SignedOut>
          <SidebarGroupContent className="mb-4">
            <SidebarGroupLabel>User</SidebarGroupLabel>
            <SidebarMenu>
              {userItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={item.url === pathname}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SignedOut>
      </SidebarFooter>
    </Sidebar>
  );
}
