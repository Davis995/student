'use client';

import {
  Paper,
  TextInput,
  PasswordInput,
  Button,
  Title,
  Text,
  Anchor,
  Container,
  Group,
  ThemeIcon,
  Stack,
  Select,
  Checkbox,
  NumberInput,
} from '@mantine/core';
import {
  IconUser,
  IconLock,
  IconMail,
  IconSchool,
  IconCalendar,
} from '@tabler/icons-react';
import { useState } from 'react';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function StudentRegister() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    grade: '',
    school: '',
    age: '',
    parentEmail: '',
  });
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      notifications.show({
        title: 'Error',
        message: 'Passwords do not match',
        color: 'red',
      });
      return;
    }

    if (!agreed) {
      notifications.show({
        title: 'Error',
        message: 'Please agree to the terms and conditions',
        color: 'red',
      });
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      notifications.show({
        title: 'Welcome to Smart Learning! 🎉',
        message: 'Your learning journey starts now',
        color: 'green',
      });
      
      // Store user data for demo
      const student = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        grade: formData.grade,
        school: formData.school,
        level: 1,
        xp: 0,
        age: formData.age,
      };
      localStorage.setItem('student', JSON.stringify(student));
      
      router.push('/dashboard');
      setLoading(false);
    }, 1500);
  };

  const updateFormData = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-900 dark:to-purple-900 flex items-center justify-center p-4">
      <Container size={480}>
        <div className="text-center mb-8">
          <Group justify="center" className="mb-4">
            <ThemeIcon size={60} radius="md" variant="gradient" gradient={{ from: 'purple', to: 'pink' }}>
              <IconSchool size={32} />
            </ThemeIcon>
          </Group>
          <Title order={1} className="text-3xl font-bold mb-2">
            Join as Student
          </Title>
          <Text c="dimmed" size="lg">
            Start your learning adventure
          </Text>
        </div>

        <Paper withBorder shadow="md" p={30} radius="md">
          <form onSubmit={handleSubmit}>
            <Stack gap="md">
              <Group grow>
                <TextInput
                  label="First Name"
                  placeholder="Alex"
                  required
                  value={formData.firstName}
                  onChange={(e) => updateFormData('firstName', e.target.value)}
                  leftSection={<IconUser size={16} />}
                />
                <TextInput
                  label="Last Name"
                  placeholder="Johnson"
                  required
                  value={formData.lastName}
                  onChange={(e) => updateFormData('lastName', e.target.value)}
                />
              </Group>
              
              <TextInput
                label="Email"
                placeholder="alex.johnson@student.edu"
                required
                value={formData.email}
                onChange={(e) => updateFormData('email', e.target.value)}
                leftSection={<IconMail size={16} />}
              />

              <Group grow>
                <Select
                  label="Grade Level"
                  placeholder="Select your grade"
                  required
                  value={formData.grade}
                  onChange={(value) => updateFormData('grade', value || '')}
                  leftSection={<IconSchool size={16} />}
                  data={[
                    'Grade 6',
                    'Grade 7',
                    'Grade 8',
                    'Grade 9',
                    'Grade 10',
                    'Grade 11',
                    'Grade 12',
                  ]}
                />

                <NumberInput
                  label="Age"
                  placeholder="15"
                  required
                  value={formData.age}
                  onChange={(value) => updateFormData('age', value || '')}
                  leftSection={<IconCalendar size={16} />}
                  min={10}
                  max={25}
                />
              </Group>

              <TextInput
                label="School/Institution"
                placeholder="Springfield High School"
                required
                value={formData.school}
                onChange={(e) => updateFormData('school', e.target.value)}
                leftSection={<IconSchool size={16} />}
              />

              <TextInput
                label="Parent/Guardian Email"
                placeholder="parent@email.com"
                required
                value={formData.parentEmail}
                onChange={(e) => updateFormData('parentEmail', e.target.value)}
                leftSection={<IconMail size={16} />}
                description="Required for students under 18"
              />
              
              <PasswordInput
                label="Password"
                placeholder="Create a strong password"
                required
                value={formData.password}
                onChange={(e) => updateFormData('password', e.target.value)}
                leftSection={<IconLock size={16} />}
              />
              
              <PasswordInput
                label="Confirm Password"
                placeholder="Confirm your password"
                required
                value={formData.confirmPassword}
                onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                leftSection={<IconLock size={16} />}
              />

              <Checkbox
                label={
                  <Text size="sm">
                    I agree to the{' '}
                    <Anchor size="sm">Terms of Service</Anchor>
                    {' '}and{' '}
                    <Anchor size="sm">Privacy Policy</Anchor>
                  </Text>
                }
                checked={agreed}
                onChange={(e) => setAgreed(e.currentTarget.checked)}
              />
              
              <Button type="submit" fullWidth mt="xl" loading={loading} disabled={!agreed} color="purple">
                Create Student Account
              </Button>
            </Stack>
          </form>

          <Text c="dimmed" size="sm" ta="center" mt={20}>
            Already have an account?{' '}
            <Link href="/login">
              <Anchor size="sm" component="span">
                Sign in
              </Anchor>
            </Link>
          </Text>
        </Paper>

        <Text c="dimmed" size="xs" ta="center" mt="lg">
          Are you a teacher?{' '}
          <Link href="http://localhost:3001/register">
            <Anchor size="xs" component="span">
              Teacher Registration
            </Anchor>
          </Link>
        </Text>
      </Container>
    </div>
  );
}
