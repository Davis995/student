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
} from '@mantine/core';
import {
  IconRobot,
  IconBook,
  IconFileText,
  IconChartBar,
  IconBulb,
  IconWand,
  IconBrain,
  IconTarget,
} from '@tabler/icons-react';
import { useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import StudentLayout from '@/components/Layout/StudentLayout';

const aiTools = [
  {
    title: 'Homework Helper',
    description: 'Get instant help with your homework questions',
    icon: IconBook,
    color: 'blue',
    category: 'Study Help',
    usage: '23 this week',
  },
  {
    title: 'Study Plan Generator',
    description: 'Create personalized study schedules for exams',
    icon: IconTarget,
    color: 'green',
    category: 'Planning',
    usage: '8 this week',
  },
  {
    title: 'Practice Exam Creator',
    description: 'Generate practice tests based on your curriculum',
    icon: IconFileText,
    color: 'orange',
    category: 'Practice',
    usage: '12 this week',
  },
  {
    title: 'Learning Path Optimizer',
    description: 'Get personalized learning recommendations',
    icon: IconWand,
    color: 'purple',
    category: 'Personalization',
    usage: '15 this week',
  },
  {
    title: 'Concept Explainer',
    description: 'Break down complex topics into simple explanations',
    icon: IconBrain,
    color: 'teal',
    category: 'Understanding',
    usage: '18 this week',
  },
  {
    title: 'Essay Writing Assistant',
    description: 'Get help structuring and improving your essays',
    icon: IconChartBar,
    color: 'red',
    category: 'Writing',
    usage: '7 this week',
  },
];

export default function AITools() {
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedTool, setSelectedTool] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleToolClick = (tool: any) => {
    setSelectedTool(tool);
    open();
  };

  const handleGenerate = async () => {
    setLoading(true);
    // Simulate AI generation
    setTimeout(() => {
      setLoading(false);
      close();
      notifications.show({
        title: 'Success!',
        message: `${selectedTool?.title} has been generated successfully`,
        color: 'green',
      });
    }, 2000);
  };

  return (
    <StudentLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" className="mb-6">
          <div>
            <Title order={2}>AI Study Helper 🤖</Title>
            <Text c="dimmed" size="sm">
              Boost your learning with AI-powered study tools
            </Text>
          </div>
          <Group>
            <Badge size="lg" variant="light" color="purple">
              83 AI helps used
            </Badge>
            <Badge size="lg" variant="light" color="yellow">
              Trial: 5 days left
            </Badge>
          </Group>
        </Group>

        {/* Usage Stats */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} className="mb-6">
          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                This Week
              </Text>
              <ThemeIcon color="blue" variant="light" size={38} radius="md">
                <IconRobot size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">83</Text>
              <Text c="teal" size="sm" fw={500}>
                +15 from last week
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Most Used
              </Text>
              <ThemeIcon color="purple" variant="light" size={38} radius="md">
                <IconWand size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-lg font-bold">Homework Helper</Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Time Saved
              </Text>
              <ThemeIcon color="green" variant="light" size={38} radius="md">
                <IconBulb size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">8.5h</Text>
              <Text c="teal" size="sm" fw={500}>
                saved this week
              </Text>
            </Group>
          </Paper>

          <Paper withBorder p="md" radius="md">
            <Group justify="space-between">
              <Text size="xs" c="dimmed" className="uppercase font-semibold">
                Accuracy
              </Text>
              <ThemeIcon color="orange" variant="light" size={38} radius="md">
                <IconTarget size={20} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mt={25}>
              <Text className="text-2xl font-bold">96%</Text>
              <Text c="teal" size="sm" fw={500}>
                accuracy
              </Text>
            </Group>
          </Paper>
        </SimpleGrid>

        {/* AI Tools Grid */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
          {aiTools.map((tool, index) => (
            <Card
              key={index}
              withBorder
              p="lg"
              radius="md"
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleToolClick(tool)}
            >
              <Group justify="space-between" className="mb-4">
                <ThemeIcon size={48} radius="md" variant="light" color={tool.color}>
                  <tool.icon size={24} />
                </ThemeIcon>
                <Badge variant="light" size="sm">
                  {tool.category}
                </Badge>
              </Group>

              <Text fw={600} size="lg" className="mb-2">
                {tool.title}
              </Text>
              
              <Text c="dimmed" size="sm" className="mb-4">
                {tool.description}
              </Text>

              <Group justify="space-between">
                <Text size="xs" c="dimmed">
                  {tool.usage}
                </Text>
                <Button variant="light" size="xs" color={tool.color}>
                  Use Tool
                </Button>
              </Group>
            </Card>
          ))}
        </SimpleGrid>

        {/* AI Tool Modal */}
        <Modal
          opened={opened}
          onClose={close}
          title={
            <Group>
              {selectedTool && (
                <ThemeIcon size={32} radius="md" variant="light" color={selectedTool.color}>
                  <selectedTool.icon size={16} />
                </ThemeIcon>
              )}
              <Text fw={600}>{selectedTool?.title}</Text>
            </Group>
          }
          size="lg"
        >
          {selectedTool?.title === 'Homework Helper' && (
            <div className="space-y-4">
              <TextInput
                label="Subject"
                placeholder="e.g., Mathematics, Physics, English"
                required
              />
              <TextInput
                label="Topic/Chapter"
                placeholder="e.g., Quadratic Equations, Photosynthesis"
                required
              />
              <Textarea
                label="Your Question"
                placeholder="Describe what you need help with..."
                minRows={4}
                required
              />
              <Select
                label="Difficulty Level"
                placeholder="Select difficulty"
                data={['Beginner', 'Intermediate', 'Advanced']}
                required
              />
              <Group justify="flex-end" className="mt-6">
                <Button variant="subtle" onClick={close}>
                  Cancel
                </Button>
                <Button loading={loading} onClick={handleGenerate}>
                  Get Help
                </Button>
              </Group>
            </div>
          )}

          {selectedTool?.title === 'Study Plan Generator' && (
            <div className="space-y-4">
              <TextInput
                label="Subject"
                placeholder="e.g., Mathematics, Physics, English"
                required
              />
              <TextInput
                label="Upcoming Exam/Test"
                placeholder="e.g., Midterm Exam, Chapter Test"
                required
              />
              <Select
                label="Time Available"
                placeholder="How much time do you have?"
                data={['1 week', '2 weeks', '1 month', '2 months']}
                required
              />
              <NumberInput
                label="Study Hours per Day"
                placeholder="2"
                min={1}
                max={8}
                required
              />
              <Textarea
                label="Topics to Focus On"
                placeholder="List the topics you want to prioritize..."
                minRows={3}
              />
              <Group justify="flex-end" className="mt-6">
                <Button variant="subtle" onClick={close}>
                  Cancel
                </Button>
                <Button loading={loading} onClick={handleGenerate}>
                  Generate Study Plan
                </Button>
              </Group>
            </div>
          )}

          {/* Add more tool-specific forms as needed */}
        </Modal>
      </div>
    </StudentLayout>
  );
}
