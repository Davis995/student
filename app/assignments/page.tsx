'use client';

import {
  Grid,
  Card,
  Text,
  Title,
  Group,
  Button,
  Badge,
  SimpleGrid,
  Paper,
  ThemeIcon,
  Modal,
  TextInput,
  Textarea,
  Select,
  Table,
  ActionIcon,
  Progress,
  Stack,
  FileInput,
  Tabs,
} from '@mantine/core';
import {
  IconClipboardList,
  IconCalendar,
  IconUpload,
  IconEye,
  IconEdit,
  IconCheck,
  IconClock,
  IconAlertTriangle,
  IconFile,
  IconDownload,
  IconStar,
} from '@tabler/icons-react';
import { useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import StudentLayout from '@/components/Layout/StudentLayout';

const assignments = [
  {
    id: 1,
    title: 'Physics Lab Report - Pendulum Motion',
    subject: 'Physics',
    dueDate: '2024-01-16',
    status: 'pending',
    priority: 'high',
    points: 100,
    description: 'Analyze pendulum motion and write a comprehensive lab report',
    submittedAt: null,
    grade: null,
    feedback: null,
  },
  {
    id: 2,
    title: 'Math Problem Set 12 - Calculus',
    subject: 'Mathematics',
    dueDate: '2024-01-18',
    status: 'submitted',
    priority: 'medium',
    points: 50,
    description: 'Solve integration and differentiation problems',
    submittedAt: '2024-01-15',
    grade: 95,
    feedback: 'Excellent work! Clear solutions and good explanations.',
  },
  {
    id: 3,
    title: 'History Essay - World War II Impact',
    subject: 'History',
    dueDate: '2024-01-20',
    status: 'draft',
    priority: 'low',
    points: 75,
    description: 'Write a 1500-word essay on WWII\'s economic impact',
    submittedAt: null,
    grade: null,
    feedback: null,
  },
  {
    id: 4,
    title: 'Chemistry Lab - Acid-Base Reactions',
    subject: 'Chemistry',
    dueDate: '2024-01-14',
    status: 'graded',
    priority: 'medium',
    points: 80,
    description: 'Conduct experiments and analyze acid-base reactions',
    submittedAt: '2024-01-13',
    grade: 88,
    feedback: 'Good experimental procedure. Could improve data analysis.',
  },
];

const stats = [
  {
    title: 'Total Assignments',
    value: assignments.length.toString(),
    icon: IconClipboardList,
    color: 'blue',
  },
  {
    title: 'Submitted',
    value: assignments.filter(a => a.status === 'submitted' || a.status === 'graded').length.toString(),
    icon: IconCheck,
    color: 'green',
  },
  {
    title: 'Pending',
    value: assignments.filter(a => a.status === 'pending').length.toString(),
    icon: IconClock,
    color: 'orange',
  },
  {
    title: 'Avg Grade',
    value: '92%',
    icon: IconStar,
    color: 'purple',
  },
];

export default function Assignments() {
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('all');

  const handleSubmit = (assignment: any) => {
    setSelectedAssignment(assignment);
    open();
  };

  const handleFileSubmission = () => {
    close();
    notifications.show({
      title: 'Assignment Submitted!',
      message: 'Your assignment has been submitted successfully',
      color: 'green',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return 'blue';
      case 'graded': return 'green';
      case 'pending': return 'orange';
      case 'draft': return 'gray';
      default: return 'gray';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'blue';
      default: return 'gray';
    }
  };

  const filteredAssignments = assignments.filter(assignment => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return assignment.status === 'pending' || assignment.status === 'draft';
    if (activeTab === 'submitted') return assignment.status === 'submitted';
    if (activeTab === 'graded') return assignment.status === 'graded';
    return true;
  });

  return (
    <StudentLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" align="flex-start" className="mb-6" wrap="wrap">
          <div className="flex-1 min-w-0">
            <Title order={2} className="mb-2">My Assignments 📝</Title>
            <Text c="dimmed" size="sm" className="break-words">
              Track and submit your assignments
            </Text>
          </div>
          <Badge size="lg" variant="light" color="purple" className="shrink-0 ml-4">
            {assignments.filter(a => a.status === 'pending').length} due soon
          </Badge>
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
              </Group>
            </Paper>
          ))}
        </SimpleGrid>

        {/* Tabs */}
        <Tabs value={activeTab} onChange={(value) => setActiveTab(value || 'all')} className="mb-6">
          <Tabs.List>
            <Tabs.Tab value="all">All Assignments</Tabs.Tab>
            <Tabs.Tab value="pending">Pending</Tabs.Tab>
            <Tabs.Tab value="submitted">Submitted</Tabs.Tab>
            <Tabs.Tab value="graded">Graded</Tabs.Tab>
          </Tabs.List>
        </Tabs>

        {/* Assignments Grid */}
        <SimpleGrid cols={{ base: 1, md: 2 }}>
          {filteredAssignments.map((assignment) => (
            <Card key={assignment.id} withBorder p="lg" radius="md" className="hover:shadow-lg transition-shadow">
              <Group justify="space-between" className="mb-4">
                <div>
                  <Text fw={600} size="lg">{assignment.title}</Text>
                  <Text c="dimmed" size="sm">{assignment.subject}</Text>
                </div>
                <Group>
                  <Badge variant="light" color={getPriorityColor(assignment.priority)} size="sm">
                    {assignment.priority}
                  </Badge>
                  <Badge variant="light" color={getStatusColor(assignment.status)} size="sm">
                    {assignment.status}
                  </Badge>
                </Group>
              </Group>

              <Text size="sm" c="dimmed" className="mb-4">
                {assignment.description}
              </Text>

              <SimpleGrid cols={2} className="mb-4">
                <div>
                  <Text size="xs" c="dimmed">Due Date</Text>
                  <Text fw={500} size="sm">
                    {new Date(assignment.dueDate).toLocaleDateString()}
                  </Text>
                </div>
                <div>
                  <Text size="xs" c="dimmed">Points</Text>
                  <Text fw={500} size="sm">{assignment.points} pts</Text>
                </div>
                {assignment.grade && (
                  <>
                    <div>
                      <Text size="xs" c="dimmed">Grade</Text>
                      <Text fw={500} size="sm" c="green">{assignment.grade}%</Text>
                    </div>
                    <div>
                      <Text size="xs" c="dimmed">Submitted</Text>
                      <Text fw={500} size="sm">
                        {assignment.submittedAt ? new Date(assignment.submittedAt).toLocaleDateString() : 'Not submitted'}
                      </Text>
                    </div>
                  </>
                )}
              </SimpleGrid>

              {assignment.feedback && (
                <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <Text size="xs" c="dimmed" className="mb-1">Teacher Feedback:</Text>
                  <Text size="sm">{assignment.feedback}</Text>
                </div>
              )}

              <Group justify="space-between">
                <Group>
                  {assignment.status === 'pending' || assignment.status === 'draft' ? (
                    <Button 
                      size="sm" 
                      leftSection={<IconUpload size={16} />}
                      onClick={() => handleSubmit(assignment)}
                    >
                      Submit
                    </Button>
                  ) : (
                    <Button size="sm" variant="light" leftSection={<IconEye size={16} />}>
                      View Submission
                    </Button>
                  )}
                </Group>
                <Text size="xs" c="dimmed">
                  {new Date(assignment.dueDate) < new Date() && assignment.status === 'pending' ? (
                    <Group gap="xs">
                      <IconAlertTriangle size={14} color="red" />
                      <span style={{ color: 'red' }}>Overdue</span>
                    </Group>
                  ) : (
                    `Due in ${Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days`
                  )}
                </Text>
              </Group>
            </Card>
          ))}
        </SimpleGrid>

        {/* Submit Assignment Modal */}
        <Modal
          opened={opened}
          onClose={close}
          title={
            <Group>
              <ThemeIcon size={32} radius="md" variant="light" color="blue">
                <IconUpload size={16} />
              </ThemeIcon>
              <Text fw={600}>Submit Assignment</Text>
            </Group>
          }
          size="lg"
        >
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Text fw={500}>{selectedAssignment?.title}</Text>
              <Text size="sm" c="dimmed">{selectedAssignment?.subject}</Text>
              <Text size="xs" c="dimmed">Due: {selectedAssignment?.dueDate}</Text>
            </div>

            <FileInput
              label="Upload File"
              placeholder="Choose file to upload"
              leftSection={<IconFile size={16} />}
              accept=".pdf,.doc,.docx,.txt"
              required
            />

            <Textarea
              label="Submission Notes (Optional)"
              placeholder="Add any notes about your submission..."
              minRows={3}
            />

            <Group justify="flex-end" className="mt-6">
              <Button variant="subtle" onClick={close}>
                Cancel
              </Button>
              <Button onClick={handleFileSubmission}>
                Submit Assignment
              </Button>
            </Group>
          </div>
        </Modal>
      </div>
    </StudentLayout>
  );
}
