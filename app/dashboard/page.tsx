'use client';

import {
  Grid,
  Card,
  Text,
  Title,
  Group,
  Badge,
  Progress,
  SimpleGrid,
  Paper,
  ThemeIcon,
  RingProgress,
  Center,
  Stack,
  Button,
  Avatar,
} from '@mantine/core';
import {
  IconBook,
  IconTrendingUp,
  IconRobot,
  IconCalendar,
  IconMessage,
  IconAward,
  IconTrophy,
  IconTarget,
  IconClock,
  IconStar,
  IconFlame,
  IconBrain,
} from '@tabler/icons-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StudentLayout from '@/components/Layout/StudentLayout';

const data = [
  { name: 'Mon', performance: 85 },
  { name: 'Tue', performance: 78 },
  { name: 'Wed', performance: 92 },
  { name: 'Thu', performance: 88 },
  { name: 'Fri', performance: 95 },
];

const stats = [
  {
    title: 'Current Level',
    value: '12',
    diff: 'Level 11 → 12',
    icon: IconTrophy,
    color: 'purple',
  },
  {
    title: 'Active Courses',
    value: '6',
    diff: '+1 this semester',
    icon: IconBook,
    color: 'blue',
  },
  {
    title: 'Avg Grade',
    value: '92%',
    diff: '+5% this month',
    icon: IconTrendingUp,
    color: 'green',
  },
  {
    title: 'Study Streak',
    value: '15',
    diff: 'days',
    icon: IconFlame,
    color: 'orange',
  },
];

const achievements = [
  { title: 'Math Wizard', description: 'Scored 100% on 5 math quizzes', icon: IconStar, color: 'yellow' },
  { title: 'Study Streak', description: '15 days of continuous learning', icon: IconFlame, color: 'orange' },
  { title: 'AI Helper', description: 'Used AI tools 50+ times', icon: IconBrain, color: 'purple' },
];

const upcomingAssignments = [
  { title: 'Physics Lab Report', subject: 'Physics', dueDate: 'Tomorrow', priority: 'high' },
  { title: 'Math Problem Set 12', subject: 'Mathematics', dueDate: 'Jan 18', priority: 'medium' },
  { title: 'History Essay', subject: 'History', dueDate: 'Jan 20', priority: 'low' },
];

const recentActivities = [
  {
    title: 'Chemistry Quiz Completed',
    description: 'Scored 95% - Excellent work!',
    time: '2 hours ago',
    status: 'completed',
  },
  {
    title: 'AI Study Plan Generated',
    description: 'Personalized plan for Physics exam',
    time: '4 hours ago',
    status: 'generated',
  },
  {
    title: 'Assignment Submitted',
    description: 'Math Problem Set 11',
    time: '1 day ago',
    status: 'submitted',
  },
];

export default function Dashboard() {
  return (
    <StudentLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" className="mb-6">
          <div>
            <Title order={2}>Welcome back, Alex! 🎓</Title>
            <Text c="dimmed" size="sm">
              Ready to continue your learning journey?
            </Text>
          </div>
          <Group>
            <Badge size="lg" variant="light" color="purple">
              Level 12 • 2,450 XP
            </Badge>
            <Badge size="lg" variant="light" color="yellow">
              Trial: 5 days left
            </Badge>
          </Group>
        </Group>

        {/* Stats Cards */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} className="mb-6">
          {stats.map((stat) => (
            <Paper withBorder p="md" radius="md" key={stat.title}>
              <Group justify="space-between">
                <Text size="xs" c="dimmed" className="uppercase font-semibold">
                  {stat.title}
                </Text>
                <ThemeIcon color={stat.color} variant="light" size={38} radius="md">
                  <stat.icon size={20} />
                </ThemeIcon>
              </Group>

              <Group align="flex-end" gap="xs" mt={25}>
                <Text className="text-2xl font-bold">{stat.value}</Text>
                <Text c="teal" size="sm" fw={500} className="leading-none">
                  {stat.diff}
                </Text>
              </Group>
            </Paper>
          ))}
        </SimpleGrid>

        <Grid>
          <Grid.Col span={{ base: 12, md: 8 }}>
            {/* Performance Chart */}
            <Card withBorder p="lg" radius="md" className="mb-6">
              <Group justify="space-between" className="mb-4">
                <Text fw={600}>My Performance This Week</Text>
                <Badge variant="light" color="green">Average: 92%</Badge>
              </Group>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="performance" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Recent Activities */}
            <Card withBorder p="lg" radius="md">
              <Text fw={600} className="mb-4">Recent Activities</Text>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                    <ThemeIcon 
                      size={32} 
                      radius="md" 
                      variant="light"
                      color={activity.status === 'completed' ? 'green' : activity.status === 'generated' ? 'purple' : 'blue'}
                    >
                      {activity.status === 'completed' ? <IconAward size={16} /> : 
                       activity.status === 'generated' ? <IconRobot size={16} /> : 
                       <IconBook size={16} />}
                    </ThemeIcon>
                    <div className="flex-1">
                      <Text fw={500} size="sm">{activity.title}</Text>
                      <Text c="dimmed" size="xs">{activity.description}</Text>
                      <Text c="dimmed" size="xs" className="mt-1">{activity.time}</Text>
                    </div>
                    <Badge 
                      size="xs" 
                      variant="light"
                      color={activity.status === 'completed' ? 'green' : activity.status === 'generated' ? 'purple' : 'blue'}
                    >
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            {/* Upcoming Assignments */}
            <Card withBorder p="lg" radius="md" className="mb-6">
              <Text fw={600} className="mb-4">Upcoming Assignments</Text>
              <Stack gap="sm">
                {upcomingAssignments.map((assignment, index) => (
                  <div key={index} className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <Group justify="space-between" align="flex-start">
                      <div className="flex-1">
                        <Text size="sm" fw={500}>{assignment.title}</Text>
                        <Text size="xs" c="dimmed">{assignment.subject}</Text>
                        <Text size="xs" c="dimmed" className="mt-1">
                          Due: {assignment.dueDate}
                        </Text>
                      </div>
                      <Badge 
                        size="xs" 
                        color={assignment.priority === 'high' ? 'red' : assignment.priority === 'medium' ? 'orange' : 'blue'}
                      >
                        {assignment.priority}
                      </Badge>
                    </Group>
                  </div>
                ))}
              </Stack>
              <Button variant="light" fullWidth className="mt-4">
                View All Assignments
              </Button>
            </Card>

            {/* Recent Achievements */}
            <Card withBorder p="lg" radius="md" className="mb-6">
              <Text fw={600} className="mb-4">Recent Achievements</Text>
              <Stack gap="sm">
                {achievements.map((achievement, index) => (
                  <Group key={index}>
                    <ThemeIcon size={32} variant="light" color={achievement.color}>
                      <achievement.icon size={16} />
                    </ThemeIcon>
                    <div>
                      <Text size="sm" fw={500}>{achievement.title}</Text>
                      <Text size="xs" c="dimmed">{achievement.description}</Text>
                    </div>
                  </Group>
                ))}
              </Stack>
            </Card>

            {/* Study Progress */}
            <Card withBorder p="lg" radius="md">
              <Text fw={600} className="mb-4">Today's Study Progress</Text>
              <Center>
                <RingProgress
                  size={120}
                  thickness={12}
                  sections={[
                    { value: 75, color: 'purple', tooltip: 'Study time: 3h 45m' },
                  ]}
                  label={
                    <Center>
                      <div className="text-center">
                        <Text fw={700} size="lg">75%</Text>
                        <Text size="xs" c="dimmed">Goal</Text>
                      </div>
                    </Center>
                  }
                />
              </Center>
              <Group justify="space-between" className="mt-4">
                <div className="text-center">
                  <Text fw={600} c="purple">3h 45m</Text>
                  <Text size="xs" c="dimmed">Studied</Text>
                </div>
                <div className="text-center">
                  <Text fw={600} c="gray">1h 15m</Text>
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
