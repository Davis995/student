'use client';

import {
  Paper,
  TextInput,
  PasswordInput,
  Checkbox,
  Button,
  Title,
  Text,
  Anchor,
  Container,
  Group,
  Card,
  ThemeIcon,
  Stack,
  Divider,
  Badge,
} from '@mantine/core';
import {
  IconUser,
  IconLock,
  IconSchool,
  IconBrandGoogle,
  IconBrandWindows,
  IconTrophy,
} from '@tabler/icons-react';
import { useState } from 'react';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// Sample student login data
const sampleStudents = [
  {
    email: 'student@demo.com',
    password: 'student123',
    name: 'Alex Johnson',
    grade: 'Grade 10',
    level: 12,
    xp: 2450,
    school: 'Springfield High School',
  },
  {
    email: 'sarah.chen@student.edu',
    password: 'password123',
    name: 'Sarah Chen',
    grade: 'Grade 11',
    level: 15,
    xp: 3200,
    school: 'Springfield High School',
  },
  {
    email: 'mike.rodriguez@student.edu',
    password: 'mike123',
    name: 'Mike Rodriguez',
    grade: 'Grade 9',
    level: 8,
    xp: 1850,
    school: 'Springfield High School',
  },
];

export default function StudentLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // Check against sample data
      const student = sampleStudents.find(
        s => s.email === email && s.password === password
      );

      if (student) {
        notifications.show({
          title: 'Welcome back! 🎉',
          message: `Ready to continue learning, ${student.name}?`,
          color: 'green',
        });
        // Store user data in localStorage for demo
        localStorage.setItem('student', JSON.stringify(student));
        router.push('/dashboard');
      } else {
        notifications.show({
          title: 'Login Failed',
          message: 'Invalid email or password',
          color: 'red',
        });
      }
      setLoading(false);
    }, 1000);
  };

  const fillDemoData = () => {
    setEmail('student@demo.com');
    setPassword('student123');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-900 dark:to-purple-900 flex items-center justify-center p-4">
      <Container size={420}>
        <div className="text-center mb-8">
          <Group justify="center" className="mb-4">
            <ThemeIcon size={60} radius="md" variant="gradient" gradient={{ from: 'purple', to: 'pink' }}>
              <IconSchool size={32} />
            </ThemeIcon>
          </Group>
          <Title order={1} className="text-3xl font-bold mb-2">
            Student Portal
          </Title>
          <Text c="dimmed" size="lg">
            Continue your learning journey
          </Text>
          <Group justify="center" className="mt-4">
            <Badge variant="light" color="purple" leftSection={<IconTrophy size={14} />}>
              Level Up Your Learning
            </Badge>
          </Group>
        </div>

        <Paper withBorder shadow="md" p={30} mt={30} radius="md">
          <form onSubmit={handleLogin}>
            <Stack gap="md">
              <TextInput
                label="Email"
                placeholder="your@student.edu"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftSection={<IconUser size={16} />}
              />
              
              <PasswordInput
                label="Password"
                placeholder="Your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftSection={<IconLock size={16} />}
              />
              
              <Group justify="space-between" mt="lg">
                <Checkbox label="Remember me" />
                <Anchor component="button" size="sm">
                  Forgot password?
                </Anchor>
              </Group>
              
              <Button type="submit" fullWidth mt="xl" loading={loading} color="purple">
                Sign in
              </Button>

              <Button 
                variant="light" 
                fullWidth 
                onClick={fillDemoData}
                color="green"
              >
                Use Demo Account
              </Button>
            </Stack>
          </form>

          <Divider label="Or continue with" labelPosition="center" my="lg" />

          <Group grow mb="md" mt="md">
            <Button variant="default" leftSection={<IconBrandGoogle size={16} />}>
              Google
            </Button>
            <Button variant="default" leftSection={<IconBrandWindows size={16} />}>
              Microsoft
            </Button>
          </Group>

          <Text c="dimmed" size="sm" ta="center" mt={20}>
            Don't have an account?{' '}
            <Link href="/register">
              <Anchor size="sm" component="span">
                Create account
              </Anchor>
            </Link>
          </Text>
        </Paper>

        {/* Demo Credentials Cards */}
        <Stack gap="sm" mt="lg">
          <Card withBorder p="md" className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700">
            <Text fw={600} size="sm" className="mb-2 text-green-800 dark:text-green-200">
              Demo Student Account:
            </Text>
            <Text size="xs" c="dimmed">Email: student@demo.com</Text>
            <Text size="xs" c="dimmed">Password: student123</Text>
            <Text size="xs" c="dimmed">Level 12 • 2,450 XP</Text>
          </Card>

          <Card withBorder p="sm" className="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700">
            <Text fw={500} size="xs" className="mb-1 text-purple-800 dark:text-purple-200">
              More Demo Accounts:
            </Text>
            <Text size="xs" c="dimmed">sarah.chen@student.edu / password123 (Level 15)</Text>
            <Text size="xs" c="dimmed">mike.rodriguez@student.edu / mike123 (Level 8)</Text>
          </Card>
        </Stack>

        <Text c="dimmed" size="xs" ta="center" mt="lg">
          Are you a teacher?{' '}
          <Link href="http://localhost:3001/login">
            <Anchor size="xs" component="span">
              Teacher Portal
            </Anchor>
          </Link>
        </Text>
      </Container>
    </div>
  );
}
