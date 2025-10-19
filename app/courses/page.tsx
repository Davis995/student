'use client';

import {
  Grid,
  Card,
  Text,
  Title,
  Group,
  Badge,
  SimpleGrid,
  Paper,
  ThemeIcon,
  Progress,
  Button,
} from '@mantine/core';
import {
  IconBook,
  IconClock,
  IconUsers,
  IconTrendingUp,
} from '@tabler/icons-react';
import StudentLayout from '@/components/Layout/StudentLayout';

const courses = [
  {
    id: 1,
    name: 'Advanced Mathematics',
    instructor: 'Dr. Smith',
    progress: 75,
    students: 28,
    color: 'blue',
  },
  {
    id: 2,
    name: 'Physics Fundamentals',
    instructor: 'Prof. Johnson',
    progress: 60,
    students: 25,
    color: 'green',
  },
  {
    id: 3,
    name: 'Chemistry Lab',
    instructor: 'Dr. Brown',
    progress: 85,
    students: 22,
    color: 'orange',
  },
];

export default function Courses() {
  return (
    <StudentLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" align="flex-start" className="mb-6" wrap="wrap">
          <div className="flex-1 min-w-0">
            <Title order={2} className="mb-2">My Courses 📚</Title>
            <Text c="dimmed" size="sm" className="break-words">
              Track your enrolled courses and progress
            </Text>
          </div>
          <Badge size="lg" variant="light" color="blue" className="shrink-0 ml-4">
            {courses.length} Active Courses
          </Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
          {courses.map((course) => (
            <Card key={course.id} withBorder p="lg" radius="md" className="hover:shadow-lg transition-shadow">
              <Group justify="space-between" className="mb-4">
                <ThemeIcon size={48} radius="md" variant="light" color={course.color}>
                  <IconBook size={24} />
                </ThemeIcon>
                <Badge variant="light" color={course.color}>
                  {course.progress}% Complete
                </Badge>
              </Group>

              <Text fw={600} size="lg" className="mb-2">
                {course.name}
              </Text>
              
              <Text c="dimmed" size="sm" className="mb-4">
                Instructor: {course.instructor}
              </Text>

              <Progress value={course.progress} color={course.color} size="sm" className="mb-4" />

              <Group justify="space-between">
                <Group>
                  <IconUsers size={16} />
                  <Text size="sm">{course.students} students</Text>
                </Group>
                <Button variant="light" size="sm" color={course.color}>
                  Continue
                </Button>
              </Group>
            </Card>
          ))}
        </SimpleGrid>
      </div>
    </StudentLayout>
  );
}
