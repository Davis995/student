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
  Progress,
} from '@mantine/core';
import {
  IconDashboard,
  IconBook,
  IconClipboardList,
  IconChartBar,
  IconMessage,
  IconSettings,
  IconBell,
  IconLogout,
  IconUser,
  IconMoon,
  IconSun,
  IconRobot,
  IconTrophy,
  IconCalendar,
} from '@tabler/icons-react';
import { useMantineColorScheme } from '@mantine/core';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface StudentLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { icon: IconDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: IconBook, label: 'My Courses', href: '/courses' },
  { icon: IconClipboardList, label: 'Assignments', href: '/assignments' },
  { icon: IconRobot, label: 'AI Study Helper', href: '/ai-tools' },
  { icon: IconTrophy, label: 'Achievements', href: '/achievements' },
  { icon: IconChartBar, label: 'Progress', href: '/progress' },
  { icon: IconMessage, label: 'Messages', href: '/messages' },
  { icon: IconSettings, label: 'Settings', href: '/settings' },
];

export default function StudentLayout({ children }: StudentLayoutProps) {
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
      <AppShell.Navbar p="md">
        <AppShell.Section grow>
            <Group className="mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Text size="sm" fw={700} c="white">S</Text>
              </div>
              <Text size="lg" fw={700}>Smart Learning</Text>
            </Group>

            {/* Student Level & XP */}
            <div className="mb-6 p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
              <Group justify="space-between" className="mb-2">
                <Text size="sm" fw={600}>Level 12</Text>
                <Text size="xs" c="dimmed">2,450 XP</Text>
              </Group>
              <Progress value={75} color="purple" size="sm" />
              <Text size="xs" c="dimmed" className="mt-1">750 XP to next level</Text>
            </div>

            <div className="space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <div
                    key={item.href}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-purple-500 text-white'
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
                  Trial: 5 days left
                </Text>
                <Text size="xs" c="dimmed">
                  Upgrade to unlock all features
                </Text>
              </div>
            </div>
        </AppShell.Section>
      </AppShell.Navbar>
      <AppShell.Header p="md">
          <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            <Burger
              opened={opened}
              onClick={() => setOpened((o) => !o)}
              size="sm"
              color={theme.colors.gray[6]}
              mr="xl"
              hiddenFrom="sm"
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

              <Indicator inline label="5" size={16}>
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
      <AppShell.Main>
        {children}
      </AppShell.Main>
    </AppShell>
  );
}
