'use client';

import {
  Card,
  Text,
  Title,
  Group,
  Switch,
  Select,
  Button,
  TextInput,
  Stack,
  Divider,
  Avatar,
  FileInput,
} from '@mantine/core';
import {
  IconSettings,
  IconUser,
  IconBell,
  IconMoon,
  IconUpload,
} from '@tabler/icons-react';
import { useState } from 'react';
import StudentLayout from '@/components/Layout/StudentLayout';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');

  return (
    <StudentLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" className="mb-6">
          <div>
            <Title order={2}>Settings ⚙️</Title>
            <Text c="dimmed" size="sm">
              Customize your learning experience
            </Text>
          </div>
        </Group>

        <div className="max-w-2xl">
          {/* Profile Settings */}
          <Card withBorder p="lg" radius="md" className="mb-6">
            <Group className="mb-4">
              <IconUser size={20} />
              <Text fw={600}>Profile Settings</Text>
            </Group>
            
            <Stack gap="md">
              <Group>
                <Avatar size="lg" radius="xl">A</Avatar>
                <div>
                  <Text fw={500}>Alex Johnson</Text>
                  <Text size="sm" c="dimmed">Level 12 Student</Text>
                </div>
              </Group>
              
              <FileInput
                label="Profile Picture"
                placeholder="Upload new picture"
                leftSection={<IconUpload size={16} />}
                accept="image/*"
              />
              
              <TextInput
                label="Display Name"
                defaultValue="Alex Johnson"
              />
              
              <TextInput
                label="Email"
                defaultValue="alex.johnson@email.com"
                disabled
              />
            </Stack>
          </Card>

          {/* Notification Settings */}
          <Card withBorder p="lg" radius="md" className="mb-6">
            <Group className="mb-4">
              <IconBell size={20} />
              <Text fw={600}>Notifications</Text>
            </Group>
            
            <Stack gap="md">
              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Push Notifications</Text>
                  <Text size="xs" c="dimmed">Receive notifications about assignments and messages</Text>
                </div>
                <Switch
                  checked={notifications}
                  onChange={(event) => setNotifications(event.currentTarget.checked)}
                />
              </Group>
              
              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Email Notifications</Text>
                  <Text size="xs" c="dimmed">Get email updates about important events</Text>
                </div>
                <Switch defaultChecked />
              </Group>
              
              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Achievement Alerts</Text>
                  <Text size="xs" c="dimmed">Celebrate when you unlock new achievements</Text>
                </div>
                <Switch defaultChecked />
              </Group>
            </Stack>
          </Card>

          {/* Appearance Settings */}
          <Card withBorder p="lg" radius="md" className="mb-6">
            <Group className="mb-4">
              <IconMoon size={20} />
              <Text fw={600}>Appearance</Text>
            </Group>
            
            <Stack gap="md">
              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Dark Mode</Text>
                  <Text size="xs" c="dimmed">Switch between light and dark themes</Text>
                </div>
                <Switch
                  checked={darkMode}
                  onChange={(event) => setDarkMode(event.currentTarget.checked)}
                />
              </Group>
              
              <Select
                label="Language"
                value={language}
                onChange={(value) => setLanguage(value || 'en')}
                data={[
                  { value: 'en', label: 'English' },
                  { value: 'es', label: 'Spanish' },
                  { value: 'fr', label: 'French' },
                  { value: 'de', label: 'German' },
                ]}
              />
            </Stack>
          </Card>

          {/* Privacy Settings */}
          <Card withBorder p="lg" radius="md" className="mb-6">
            <Group className="mb-4">
              <IconSettings size={20} />
              <Text fw={600}>Privacy & Security</Text>
            </Group>
            
            <Stack gap="md">
              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Profile Visibility</Text>
                  <Text size="xs" c="dimmed">Allow other students to see your profile</Text>
                </div>
                <Switch defaultChecked />
              </Group>
              
              <Group justify="space-between">
                <div>
                  <Text size="sm" fw={500}>Show in Leaderboard</Text>
                  <Text size="xs" c="dimmed">Display your ranking in class leaderboards</Text>
                </div>
                <Switch defaultChecked />
              </Group>
              
              <Button variant="light" color="red" size="sm">
                Change Password
              </Button>
            </Stack>
          </Card>

          <Group justify="flex-end">
            <Button variant="subtle">Cancel</Button>
            <Button>Save Changes</Button>
          </Group>
        </div>
      </div>
    </StudentLayout>
  );
}
