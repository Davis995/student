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
  NumberInput,
  Table,
  ActionIcon,
  Menu,
  Progress,
  Avatar,
  Stack,
} from '@mantine/core';
import {
  IconUsers,
  IconBook,
  IconPlus,
  IconEdit,
  IconTrash,
  IconEye,
  IconUpload,
  IconCalendar,
  IconChartBar,
  IconDots,
  IconFileText,
  IconVideo,
  IconLink,
} from '@tabler/icons-react';
import { useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { modals } from '@mantine/modals';
import DashboardLayout from '@/components/Layout/DashboardLayout';

const classes = [
  {
    id: 1,
    name: 'Mathematics - Grade 10A',
    subject: 'Mathematics',
    grade: 'Grade 10',
    section: 'A',
    students: 28,
    totalStudents: 30,
    attendance: 93,
    avgGrade: 87,
    nextClass: '2024-01-15 09:00',
    materials: 12,
    assignments: 5,
  },
  {
    id: 2,
    name: 'Physics - Grade 11B',
    subject: 'Physics',
    grade: 'Grade 11',
    section: 'B',
    students: 25,
    totalStudents: 25,
    attendance: 100,
    avgGrade: 82,
    nextClass: '2024-01-15 11:00',
    materials: 8,
    assignments: 3,
  },
  {
    id: 3,
    name: 'Chemistry - Grade 12A',
    subject: 'Chemistry',
    grade: 'Grade 12',
    section: 'A',
    students: 22,
    totalStudents: 24,
    attendance: 92,
    avgGrade: 89,
    nextClass: '2024-01-15 14:00',
    materials: 15,
    assignments: 7,
  },
];

const recentStudents = [
  { name: 'Alice Johnson', grade: 'A+', attendance: 98, avatar: null },
  { name: 'Bob Smith', grade: 'B+', attendance: 95, avatar: null },
  { name: 'Carol Davis', grade: 'A', attendance: 92, avatar: null },
  { name: 'David Wilson', grade: 'B', attendance: 88, avatar: null },
];

export default function Classes() {
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleDeleteClass = (classItem: any) => {
    modals.openConfirmModal({
      title: 'Delete Class',
      children: (
        <Text size="sm">
          Are you sure you want to delete "{classItem.name}"? This action cannot be undone.
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => {
        notifications.show({
          title: 'Class Deleted',
          message: `${classItem.name} has been deleted successfully`,
          color: 'red',
        });
      },
    });
  };

  const handleCreateClass = () => {
    setSelectedClass(null);
    open();
  };

  const handleEditClass = (classItem: any) => {
    setSelectedClass(classItem);
    open();
  };

  return (
    <DashboardLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" className="mb-6">
          <div>
            <Title order={2}>My Classes</Title>
            <Text c="dimmed" size="sm">
              Manage your classes, students, and materials
            </Text>
          </div>
          <Group>
            <Button leftSection={<IconPlus size={16} />} onClick={handleCreateClass}>
              Create Class
            </Button>
          </Group>
        </Group>

        {/* Class Stats */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} className="mb-6">
          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Total Classes
              </Text>
              <ThemeIcon color="blue" variant="light" size={38} radius="md">
                <IconBook size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">{classes.length}</Text>
              <Text c="teal" size="sm" fw={500}>
                Active
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Total Students
              </Text>
              <ThemeIcon color="green" variant="light" size={38} radius="md">
                <IconUsers size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">
                {classes.reduce((sum, cls) => sum + cls.students, 0)}
              </Text>
              <Text c="teal" size="sm" fw={500}>
                Enrolled
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Avg Attendance
              </Text>
              <ThemeIcon color="orange" variant="light" size={38} radius="md">
                <IconCalendar size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">
                {Math.round(classes.reduce((sum, cls) => sum + cls.attendance, 0) / classes.length)}%
              </Text>
              <Text c="teal" size="sm" fw={500}>
                This week
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Avg Performance
              </Text>
              <ThemeIcon color="purple" variant="light" size={38} radius="md">
                <IconChartBar size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">
                {Math.round(classes.reduce((sum, cls) => sum + cls.avgGrade, 0) / classes.length)}%
              </Text>
              <Text c="teal" size="sm" fw={500}>
                Overall
              </Text>
            </Group>
          </Paper>
        </SimpleGrid>

        <Grid>
          <Grid.Col span={{ base: 12, md: 8 }}>
            {/* Classes Grid */}
            <SimpleGrid cols={{ base: 1, sm: 2 }} className="mb-6">
              {classes.map((classItem) => (
                <Card key={classItem.id} withBorder p="lg" radius="md" className="hover:shadow-lg transition-shadow">
                  <Group justify="space-between" className="mb-4">
                    <div>
                      <Text fw={600} size="lg">{classItem.name}</Text>
                      <Text c="dimmed" size="sm">{classItem.subject} • {classItem.grade}</Text>
                    </div>
                    <Menu shadow="md" width={200}>
                      <Menu.Target>
                        <ActionIcon variant="subtle" size="lg">
                          <IconDots size={16} />
                        </ActionIcon>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item leftSection={<IconEye size={14} />}>
                          View Details
                        </Menu.Item>
                        <Menu.Item leftSection={<IconEdit size={14} />} onClick={() => handleEditClass(classItem)}>
                          Edit Class
                        </Menu.Item>
                        <Menu.Item leftSection={<IconUpload size={14} />}>
                          Upload Material
                        </Menu.Item>
                        <Menu.Divider />
                        <Menu.Item 
                          leftSection={<IconTrash size={14} />} 
                          color="red"
                          onClick={() => handleDeleteClass(classItem)}
                        >
                          Delete Class
                        </Menu.Item>
                      </Menu.Dropdown>
                    </Menu>
                  </Group>

                  <SimpleGrid cols={2} className="mb-4">
                    <div>
                      <Text size="xs" c="dimmed">Students</Text>
                      <Text fw={600}>{classItem.students}/{classItem.totalStudents}</Text>
                    </div>
                    <div>
                      <Text size="xs" c="dimmed">Attendance</Text>
                      <Text fw={600} c="green">{classItem.attendance}%</Text>
                    </div>
                    <div>
                      <Text size="xs" c="dimmed">Avg Grade</Text>
                      <Text fw={600} c="blue">{classItem.avgGrade}%</Text>
                    </div>
                    <div>
                      <Text size="xs" c="dimmed">Materials</Text>
                      <Text fw={600}>{classItem.materials}</Text>
                    </div>
                  </SimpleGrid>

                  <div className="mb-4">
                    <Text size="xs" c="dimmed" className="mb-2">Performance</Text>
                    <Progress value={classItem.avgGrade} color="blue" size="sm" />
                  </div>

                  <Group justify="space-between">
                    <Text size="xs" c="dimmed">
                      Next: {new Date(classItem.nextClass).toLocaleDateString()}
                    </Text>
                    <Badge variant="light" color="blue">
                      {classItem.assignments} assignments
                    </Badge>
                  </Group>
                </Card>
              ))}
            </SimpleGrid>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            {/* Top Students */}
            <Card withBorder p="lg" radius="md" className="mb-6">
              <Text fw={600} className="mb-4">Top Performing Students</Text>
              <Stack gap="md">
                {recentStudents.map((student, index) => (
                  <Group key={index} justify="space-between">
                    <Group>
                      <Avatar size="sm" radius="xl">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                      <div>
                        <Text size="sm" fw={500}>{student.name}</Text>
                        <Text size="xs" c="dimmed">{student.attendance}% attendance</Text>
                      </div>
                    </Group>
                    <Badge variant="light" color="green" size="sm">
                      {student.grade}
                    </Badge>
                  </Group>
                ))}
              </Stack>
            </Card>

            {/* Quick Upload */}
            <Card withBorder p="lg" radius="md">
              <Text fw={600} className="mb-4">Quick Upload</Text>
              <Stack gap="sm">
                <Button variant="light" leftSection={<IconFileText size={16} />} fullWidth>
                  Upload Document
                </Button>
                <Button variant="light" leftSection={<IconVideo size={16} />} fullWidth>
                  Upload Video
                </Button>
                <Button variant="light" leftSection={<IconLink size={16} />} fullWidth>
                  Add Link
                </Button>
              </Stack>
            </Card>
          </Grid.Col>
        </Grid>

        {/* Create/Edit Class Modal */}
        <Modal
          opened={opened}
          onClose={close}
          title={selectedClass ? 'Edit Class' : 'Create New Class'}
          size="lg"
        >
          <div className="space-y-4">
            <TextInput
              label="Class Name"
              placeholder="e.g., Mathematics - Grade 10A"
              defaultValue={selectedClass?.name}
              required
            />
            <Group grow>
              <Select
                label="Subject"
                placeholder="Select subject"
                data={['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History']}
                defaultValue={selectedClass?.subject}
                required
              />
              <Select
                label="Grade"
                placeholder="Select grade"
                data={['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12']}
                defaultValue={selectedClass?.grade}
                required
              />
            </Group>
            <Group grow>
              <TextInput
                label="Section"
                placeholder="e.g., A, B, C"
                defaultValue={selectedClass?.section}
                required
              />
              <NumberInput
                label="Max Students"
                placeholder="30"
                min={1}
                max={50}
                defaultValue={selectedClass?.totalStudents}
                required
              />
            </Group>
            <Textarea
              label="Description"
              placeholder="Brief description of the class..."
              minRows={3}
            />
            <Group justify="flex-end" className="mt-6">
              <Button variant="subtle" onClick={close}>
                Cancel
              </Button>
              <Button onClick={() => {
                close();
                notifications.show({
                  title: 'Success!',
                  message: `Class ${selectedClass ? 'updated' : 'created'} successfully`,
                  color: 'green',
                });
              }}>
                {selectedClass ? 'Update' : 'Create'} Class
              </Button>
            </Group>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
