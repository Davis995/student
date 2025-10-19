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
  Progress as MantineProgress,
  RingProgress,
  Center,
} from '@mantine/core';
import {
  IconTrendingUp,
  IconTarget,
  IconBook,
  IconClock,
} from '@tabler/icons-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StudentLayout from '@/components/Layout/StudentLayout';

const progressData = [
  { week: 'Week 1', score: 75 },
  { week: 'Week 2', score: 82 },
  { week: 'Week 3', score: 78 },
  { week: 'Week 4', score: 88 },
  { week: 'Week 5', score: 92 },
];

export default function Progress() {
  return (
    <StudentLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" className="mb-6">
          <div>
            <Title order={2}>My Progress 📈</Title>
            <Text c="dimmed" size="sm">
              Track your learning journey and achievements
            </Text>
          </div>
          <Badge size="lg" variant="light" color="green">
            Trending Up
          </Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} className="mb-6">
          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Overall Score
              </Text>
              <ThemeIcon color="blue" variant="light" size={38} radius="md">
                <IconTrendingUp size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">92%</Text>
              <Text c="teal" size="sm" fw={500}>
                +5% this week
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Study Hours
              </Text>
              <ThemeIcon color="green" variant="light" size={38} radius="md">
                <IconClock size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">45h</Text>
              <Text c="teal" size="sm" fw={500}>
                This month
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Completed
              </Text>
              <ThemeIcon color="orange" variant="light" size={38} radius="md">
                <IconBook size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">23</Text>
              <Text c="teal" size="sm" fw={500}>
                Assignments
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Goals Met
              </Text>
              <ThemeIcon color="purple" variant="light" size={38} radius="md">
                <IconTarget size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">8/10</Text>
              <Text c="teal" size="sm" fw={500}>
                This month
              </Text>
            </Group>
          </Paper>
        </SimpleGrid>

        <Grid>
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Card withBorder p="lg" radius="md">
              <Group justify="space-between" className="mb-4">
                <Text fw={600}>Weekly Progress</Text>
                <Badge variant="light" color="green">Improving</Badge>
              </Group>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#8b5cf6" 
                      strokeWidth={3}
                      dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            <Card withBorder p="lg" radius="md">
              <Text fw={600} className="mb-4">Goal Progress</Text>
              <Center>
                <RingProgress
                  size={120}
                  thickness={12}
                  sections={[
                    { value: 80, color: 'purple', tooltip: 'Monthly goal: 80%' },
                  ]}
                  label={
                    <Center>
                      <div className="text-center">
                        <Text fw={700} size="lg">80%</Text>
                        <Text size="xs" c="dimmed">Goal</Text>
                      </div>
                    </Center>
                  }
                />
              </Center>
              <Group justify="space-between" className="mt-4">
                <div className="text-center">
                  <Text fw={600} c="purple">8</Text>
                  <Text size="xs" c="dimmed">Completed</Text>
                </div>
                <div className="text-center">
                  <Text fw={600} c="gray">2</Text>
                  <Text size="xs" c="dimmed">Remaining</Text>
                </div>
              </Group>
            </Card>
          </Grid.Col>
        </Grid>
      </div>
    </StudentLayout>
  );
}
