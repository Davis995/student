'use client';

import { useState } from 'react';
import {
  AppShell,
  Text,
  Burger,
  useMantineTheme,
  Group,
  ActionIcon,
  Menu,
  Avatar,
  Badge,
  Indicator,
} from '@mantine/core';
import {
  IconDashboard,
  IconUsers,
  IconBook,
  IconChartBar,
  IconMessage,
  IconSettings,
  IconBell,
  IconLogout,
  IconUser,
  IconMoon,
  IconSun,
  IconRobot,
} from '@tabler/icons-react';
import { useMantineColorScheme } from '@mantine/core';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { icon: IconDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: IconUsers, label: 'Classes', href: '/classes' },
  { icon: IconBook, label: 'Lessons', href: '/lessons' },
  { icon: IconRobot, label: 'AI Tools', href: '/ai-tools' },
  { icon: IconChartBar, label: 'Analytics', href: '/analytics' },
  { icon: IconMessage, label: 'Messages', href: '/messages' },
  { icon: IconSettings, label: 'Settings', href: '/settings' },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const theme = useMantineTheme();
  const [opened, setOpened] = useState(false);
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <AppShell
      header={{ height: { base: 50, md: 70 } }}
      navbar={{
        width: { sm: 200, lg: 300 },
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', padding: '0 1rem' }}>
          <Burger
            opened={opened}
            onClick={() => setOpened((o) => !o)}
            hiddenFrom="sm"
            size="sm"
          />

          <div className="flex-1" />

          <Group gap="md">
            <ActionIcon
              variant="subtle"
              onClick={() => toggleColorScheme()}
              size="lg"
            >
              {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
            </ActionIcon>

            <Indicator inline label="3" size={16}>
              <ActionIcon variant="subtle" size="lg">
                <IconBell size={18} />
              </ActionIcon>
            </Indicator>

            <Menu shadow="md" width={200}>
              <Menu.Target>
                <Avatar
                  src={null}
                  alt="Student"
                  size="sm"
                  className="cursor-pointer"
                >
                  S
                </Avatar>
              </Menu.Target>

              <Menu.Dropdown>
                <Menu.Label>Account</Menu.Label>
                <Menu.Item leftSection={<IconUser size={14} />}>Profile</Menu.Item>
                <Menu.Item leftSection={<IconSettings size={14} />}>Settings</Menu.Item>
                <Menu.Divider />
                <Menu.Item leftSection={<IconLogout size={14} />} color="red">
                  Logout
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </div>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <AppShell.Section grow>
          <Group className="mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Text size="sm" fw={700} c="white">S</Text>
            </div>
            <Text size="lg" fw={700}>Smart Learning</Text>
          </Group>

          <div className="space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <div
                  key={item.href}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  onClick={() => {
                    console.log('Navigating to:', item.href);
                    router.push(item.href);
                  }}
                >
                  <item.icon size={20} />
                  <Text size="sm" fw={isActive ? 600 : 400}>
                    {item.label}
                  </Text>
                </div>
              );
            })}
          </div>
        </AppShell.Section>

        <AppShell.Section>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg p-3">
              <Text size="xs" fw={600} c="yellow.7" className="mb-1">
                Trial: 3 days left
              </Text>
              <Text size="xs" c="dimmed">
                Upgrade to continue using AI features
              </Text>
            </div>
          </div>
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        {children}
      </AppShell.Main>
    </AppShell>
  );
}
