'use client';

import {
  Grid,
  Card,
  Text,
  Title,
  Group,
  Button,
  Badge,
  Paper,
  ThemeIcon,
  TextInput,
  Textarea,
  Avatar,
  Stack,
  ActionIcon,
  Divider,
  ScrollArea,
  Tabs,
} from '@mantine/core';
import {
  IconMessage,
  IconSend,
  IconSearch,
  IconUsers,
  IconUser,
  IconPhone,
  IconVideo,
  IconPaperclip,
  IconDots,
} from '@tabler/icons-react';
import { useState } from 'react';
import DashboardLayout from '@/components/Layout/DashboardLayout';

const conversations = [
  {
    id: 1,
    name: 'Sarah Johnson (Parent)',
    lastMessage: 'Thank you for the update on Mike\'s progress',
    time: '2 min ago',
    unread: 0,
    type: 'parent',
    student: 'Mike Johnson',
    avatar: null,
    online: true,
  },
  {
    id: 2,
    name: 'Alice Cooper',
    lastMessage: 'Can you help me with the math homework?',
    time: '15 min ago',
    unread: 2,
    type: 'student',
    student: null,
    avatar: null,
    online: true,
  },
  {
    id: 3,
    name: 'Robert Davis (Parent)',
    lastMessage: 'When is the next parent-teacher meeting?',
    time: '1 hour ago',
    unread: 1,
    type: 'parent',
    student: 'Carol Davis',
    avatar: null,
    online: false,
  },
  {
    id: 4,
    name: 'Emma Wilson',
    lastMessage: 'I submitted my assignment yesterday',
    time: '2 hours ago',
    unread: 0,
    type: 'student',
    student: null,
    avatar: null,
    online: false,
  },
];

const messages = [
  {
    id: 1,
    sender: 'Sarah Johnson',
    content: 'Hi Ms. Smith, I wanted to ask about Mike\'s performance in mathematics this week.',
    time: '10:30 AM',
    isMe: false,
  },
  {
    id: 2,
    sender: 'Me',
    content: 'Hello Sarah! Mike has been doing great this week. He scored 92% on his latest quiz and his participation in class has improved significantly.',
    time: '10:35 AM',
    isMe: true,
  },
  {
    id: 3,
    sender: 'Sarah Johnson',
    content: 'That\'s wonderful to hear! He\'s been studying hard at home. Are there any areas where he could improve?',
    time: '10:37 AM',
    isMe: false,
  },
  {
    id: 4,
    sender: 'Me',
    content: 'He\'s doing well overall. I\'d suggest focusing a bit more on geometry problems, as that\'s where most students struggle. I can send some additional practice materials if you\'d like.',
    time: '10:40 AM',
    isMe: true,
  },
  {
    id: 5,
    sender: 'Sarah Johnson',
    content: 'Thank you for the update on Mike\'s progress',
    time: '10:42 AM',
    isMe: false,
  },
];

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Add message logic here
      setNewMessage('');
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" className="mb-6">
          <div>
            <Title order={2}>Messages</Title>
            <Text c="dimmed" size="sm">
              Communicate with students and parents
            </Text>
          </div>
          <Group>
            <Badge size="lg" variant="light" color="blue">
              {conversations.reduce((sum, conv) => sum + conv.unread, 0)} unread
            </Badge>
          </Group>
        </Group>

        <Grid>
          {/* Conversations List */}
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Card withBorder p="md" radius="md" style={{ height: 'calc(100vh - 200px)' }}>
              <TextInput
                placeholder="Search conversations..."
                leftSection={<IconSearch size={16} />}
                className="mb-4"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <Tabs defaultValue="all" className="mb-4">
                <Tabs.List grow>
                  <Tabs.Tab value="all">All</Tabs.Tab>
                  <Tabs.Tab value="students">Students</Tabs.Tab>
                  <Tabs.Tab value="parents">Parents</Tabs.Tab>
                </Tabs.List>
              </Tabs>

              <ScrollArea style={{ height: 'calc(100% - 120px)' }}>
                <Stack gap="xs">
                  {filteredConversations.map((conversation) => (
                    <Paper
                      key={conversation.id}
                      p="md"
                      radius="md"
                      className={`cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                        selectedConversation.id === conversation.id ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700' : ''
                      }`}
                      onClick={() => setSelectedConversation(conversation)}
                    >
                      <Group justify="space-between" align="flex-start">
                        <Group>
                          <div className="relative">
                            <Avatar size="md" radius="xl">
                              {conversation.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </Avatar>
                            {conversation.online && (
                              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <Group justify="space-between" align="flex-start">
                              <div>
                                <Text fw={500} size="sm" truncate>
                                  {conversation.name}
                                </Text>
                                {conversation.student && (
                                  <Text size="xs" c="dimmed">
                                    Parent of {conversation.student}
                                  </Text>
                                )}
                              </div>
                              <div className="text-right">
                                <Text size="xs" c="dimmed">
                                  {conversation.time}
                                </Text>
                                {conversation.unread > 0 && (
                                  <Badge size="xs" color="blue" className="mt-1">
                                    {conversation.unread}
                                  </Badge>
                                )}
                              </div>
                            </Group>
                            <Text size="xs" c="dimmed" truncate className="mt-1">
                              {conversation.lastMessage}
                            </Text>
                          </div>
                        </Group>
                      </Group>
                    </Paper>
                  ))}
                </Stack>
              </ScrollArea>
            </Card>
          </Grid.Col>

          {/* Chat Area */}
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Card withBorder radius="md" style={{ height: 'calc(100vh - 200px)' }}>
              {/* Chat Header */}
              <Group justify="space-between" p="md" className="border-b border-gray-200 dark:border-gray-700">
                <Group>
                  <Avatar size="md" radius="xl">
                    {selectedConversation.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </Avatar>
                  <div>
                    <Text fw={500}>{selectedConversation.name}</Text>
                    <Group gap="xs">
                      <Badge size="xs" variant="light" color={selectedConversation.type === 'parent' ? 'orange' : 'blue'}>
                        {selectedConversation.type}
                      </Badge>
                      {selectedConversation.online && (
                        <Text size="xs" c="green">Online</Text>
                      )}
                    </Group>
                  </div>
                </Group>
                <Group>
                  <ActionIcon variant="subtle" size="lg">
                    <IconPhone size={18} />
                  </ActionIcon>
                  <ActionIcon variant="subtle" size="lg">
                    <IconVideo size={18} />
                  </ActionIcon>
                  <ActionIcon variant="subtle" size="lg">
                    <IconDots size={18} />
                  </ActionIcon>
                </Group>
              </Group>

              {/* Messages */}
              <ScrollArea style={{ height: 'calc(100% - 140px)' }} p="md">
                <Stack gap="md">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] p-3 rounded-lg ${
                          message.isMe
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                        }`}
                      >
                        <Text size="sm">{message.content}</Text>
                        <Text size="xs" className={`mt-1 ${message.isMe ? 'text-blue-100' : 'text-gray-500'}`}>
                          {message.time}
                        </Text>
                      </div>
                    </div>
                  ))}
                </Stack>
              </ScrollArea>

              {/* Message Input */}
              <div className="border-t border-gray-200 dark:border-gray-700 p-md">
                <Group>
                  <ActionIcon variant="subtle" size="lg">
                    <IconPaperclip size={18} />
                  </ActionIcon>
                  <TextInput
                    placeholder="Type a message..."
                    className="flex-1"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage();
                      }
                    }}
                  />
                  <ActionIcon
                    variant="filled"
                    size="lg"
                    color="blue"
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                  >
                    <IconSend size={18} />
                  </ActionIcon>
                </Group>
              </div>
            </Card>
          </Grid.Col>
        </Grid>
      </div>
    </DashboardLayout>
  );
}
