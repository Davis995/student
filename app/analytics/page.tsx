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
  Select,
  Progress,
  Table,
} from '@mantine/core';
import {
  IconTrendingUp,
  IconUsers,
  IconBook,
  IconCalendar,
  IconChartBar,
  IconTarget,
  IconAward,
  IconClock,
} from '@tabler/icons-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { useState } from 'react';
import DashboardLayout from '@/components/Layout/DashboardLayout';

const performanceData = [
  { month: 'Sep', math: 85, physics: 78, chemistry: 82 },
  { month: 'Oct', math: 87, physics: 82, chemistry: 85 },
  { month: 'Nov', math: 89, physics: 85, chemistry: 88 },
  { month: 'Dec', math: 91, physics: 88, chemistry: 90 },
  { month: 'Jan', math: 93, physics: 90, chemistry: 92 },
];

const attendanceData = [
  { day: 'Mon', attendance: 95 },
  { day: 'Tue', attendance: 92 },
  { day: 'Wed', attendance: 98 },
  { day: 'Thu', attendance: 89 },
  { day: 'Fri', attendance: 94 },
];

const subjectPerformance = [
  { subject: 'Mathematics', value: 93, color: '#3b82f6' },
  { subject: 'Physics', value: 88, color: '#10b981' },
  { subject: 'Chemistry', value: 91, color: '#f59e0b' },
];

const topStudents = [
  { name: 'Alice Johnson', grade: 'A+', score: 98, improvement: '+5%' },
  { name: 'Bob Smith', grade: 'A', score: 95, improvement: '+3%' },
  { name: 'Carol Davis', grade: 'A', score: 93, improvement: '+7%' },
  { name: 'David Wilson', grade: 'B+', score: 89, improvement: '+2%' },
  { name: 'Emma Brown', grade: 'B+', score: 87, improvement: '+4%' },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('month');
  const [selectedClass, setSelectedClass] = useState('all');

  return (
    <DashboardLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" className="mb-6">
          <div>
            <Title order={2}>Analytics Dashboard</Title>
            <Text c="dimmed" size="sm">
              Comprehensive insights into student performance and engagement
            </Text>
          </div>
          <Group>
            <Select
              placeholder="Select class"
              data={[
                { value: 'all', label: 'All Classes' },
                { value: 'math-10a', label: 'Mathematics - Grade 10A' },
                { value: 'physics-11b', label: 'Physics - Grade 11B' },
                { value: 'chemistry-12a', label: 'Chemistry - Grade 12A' },
              ]}
              value={selectedClass}
              onChange={(value) => setSelectedClass(value || 'all')}
            />
            <Select
              placeholder="Time range"
              data={[
                { value: 'week', label: 'This Week' },
                { value: 'month', label: 'This Month' },
                { value: 'semester', label: 'This Semester' },
                { value: 'year', label: 'This Year' },
              ]}
              value={timeRange}
              onChange={(value) => setTimeRange(value || 'month')}
            />
          </Group>
        </Group>

        {/* Key Metrics */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} className="mb-6">
          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Avg Performance
              </Text>
              <ThemeIcon color="blue" variant="light" size={38} radius="md">
                <IconTrendingUp size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">91%</Text>
              <Text c="teal" size="sm" fw={500}>
                +5.2% from last month
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Class Attendance
              </Text>
              <ThemeIcon color="green" variant="light" size={38} radius="md">
                <IconUsers size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">94%</Text>
              <Text c="teal" size="sm" fw={500}>
                +2.1% from last week
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Assignments Completed
              </Text>
              <ThemeIcon color="orange" variant="light" size={38} radius="md">
                <IconBook size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">87%</Text>
              <Text c="teal" size="sm" fw={500}>
                +3.4% from last week
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Engagement Score
              </Text>
              <ThemeIcon color="purple" variant="light" size={38} radius="md">
                <IconTarget size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">8.7/10</Text>
              <Text c="teal" size="sm" fw={500}>
                +0.3 from last month
              </Text>
            </Group>
          </Paper>
        </SimpleGrid>

        <Grid>
          <Grid.Col span={{ base: 12, md: 8 }}>
            {/* Performance Trends */}
            <Card withBorder p="lg" radius="md" className="mb-6">
              <Group justify="space-between" className="mb-4">
                <Text fw={600}>Performance Trends by Subject</Text>
                <Badge variant="light">Last 5 months</Badge>
              </Group>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="math" stroke="#3b82f6" strokeWidth={3} name="Mathematics" />
                    <Line type="monotone" dataKey="physics" stroke="#10b981" strokeWidth={3} name="Physics" />
                    <Line type="monotone" dataKey="chemistry" stroke="#f59e0b" strokeWidth={3} name="Chemistry" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Weekly Attendance */}
            <Card withBorder p="lg" radius="md" className="mb-6">
              <Group justify="space-between" className="mb-4">
                <Text fw={600}>Weekly Attendance Pattern</Text>
                <Badge variant="light" color="green">Avg: 94%</Badge>
              </Group>
              <div style={{ height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="attendance" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Top Students Table */}
            <Card withBorder p="lg" radius="md">
              <Text fw={600} className="mb-4">Top Performing Students</Text>
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Student</Table.Th>
                    <Table.Th>Grade</Table.Th>
                    <Table.Th>Score</Table.Th>
                    <Table.Th>Improvement</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {topStudents.map((student, index) => (
                    <Table.Tr key={index}>
                      <Table.Td>
                        <Group>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                            index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-amber-600' : 'bg-blue-500'
                          }`}>
                            {index + 1}
                          </div>
                          {student.name}
                        </Group>
                      </Table.Td>
                      <Table.Td>
                        <Badge variant="light" color="green">{student.grade}</Badge>
                      </Table.Td>
                      <Table.Td>{student.score}%</Table.Td>
                      <Table.Td>
                        <Text c="teal" fw={500}>{student.improvement}</Text>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Card>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            {/* Subject Performance */}
            <Card withBorder p="lg" radius="md" className="mb-6">
              <Text fw={600} className="mb-4">Subject Performance</Text>
              <div className="space-y-4">
                {subjectPerformance.map((subject, index) => (
                  <div key={index}>
                    <Group justify="space-between" className="mb-2">
                      <Text size="sm" fw={500}>{subject.subject}</Text>
                      <Text size="sm" fw={600}>{subject.value}%</Text>
                    </Group>
                    <Progress value={subject.value} color={subject.color} size="sm" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Class Insights */}
            <Card withBorder p="lg" radius="md" className="mb-6">
              <Text fw={600} className="mb-4">Class Insights</Text>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Group>
                    <ThemeIcon size={32} variant="light" color="blue">
                      <IconTrendingUp size={16} />
                    </ThemeIcon>
                    <div>
                      <Text size="sm" fw={500}>Performance Improving</Text>
                      <Text size="xs" c="dimmed">Math scores up 5% this month</Text>
                    </div>
                  </Group>
                </div>

                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <Group>
                    <ThemeIcon size={32} variant="light" color="green">
                      <IconAward size={16} />
                    </ThemeIcon>
                    <div>
                      <Text size="sm" fw={500}>High Engagement</Text>
                      <Text size="xs" c="dimmed">94% assignment completion</Text>
                    </div>
                  </Group>
                </div>

                <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <Group>
                    <ThemeIcon size={32} variant="light" color="orange">
                      <IconClock size={16} />
                    </ThemeIcon>
                    <div>
                      <Text size="sm" fw={500}>Attention Needed</Text>
                      <Text size="xs" c="dimmed">3 students need extra help</Text>
                    </div>
                  </Group>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card withBorder p="lg" radius="md">
              <Text fw={600} className="mb-4">Quick Stats</Text>
              <div className="space-y-3">
                <Group justify="space-between">
                  <Text size="sm">Total Lessons</Text>
                  <Text size="sm" fw={600}>47</Text>
                </Group>
                <Group justify="space-between">
                  <Text size="sm">Quizzes Given</Text>
                  <Text size="sm" fw={600}>23</Text>
                </Group>
                <Group justify="space-between">
                  <Text size="sm">Avg Study Time</Text>
                  <Text size="sm" fw={600}>2.5h/day</Text>
                </Group>
                <Group justify="space-between">
                  <Text size="sm">Parent Messages</Text>
                  <Text size="sm" fw={600}>12</Text>
                </Group>
              </div>
            </Card>
          </Grid.Col>
        </Grid>
      </div>
    </DashboardLayout>
  );
}
