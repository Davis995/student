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
  Stack,
  Avatar,
  RingProgress,
  Center,
  Tabs,
} from '@mantine/core';
import {
  IconTrophy,
  IconStar,
  IconFlame,
  IconTarget,
  IconBook,
  IconBrain,
  IconClock,
  IconUsers,
  IconAward,
  IconMedal,
  IconCrown,
  IconBolt,
} from '@tabler/icons-react';
import { useState } from 'react';
import StudentLayout from '@/components/Layout/StudentLayout';

const achievements = [
  {
    id: 1,
    title: 'Math Wizard',
    description: 'Score 100% on 5 math quizzes',
    icon: IconStar,
    color: 'yellow',
    category: 'Academic',
    progress: 5,
    total: 5,
    completed: true,
    xp: 500,
    unlockedAt: '2024-01-10',
  },
  {
    id: 2,
    title: 'Study Streak Master',
    description: 'Study for 30 consecutive days',
    icon: IconFlame,
    color: 'orange',
    category: 'Consistency',
    progress: 15,
    total: 30,
    completed: false,
    xp: 1000,
    unlockedAt: null,
  },
  {
    id: 3,
    title: 'AI Assistant Expert',
    description: 'Use AI tools 100 times',
    icon: IconBrain,
    color: 'purple',
    category: 'Technology',
    progress: 83,
    total: 100,
    completed: false,
    xp: 750,
    unlockedAt: null,
  },
  {
    id: 4,
    title: 'Perfect Attendance',
    description: 'Attend all classes for a month',
    icon: IconTarget,
    color: 'green',
    category: 'Attendance',
    progress: 22,
    total: 30,
    completed: false,
    xp: 600,
    unlockedAt: null,
  },
  {
    id: 5,
    title: 'Speed Learner',
    description: 'Complete 10 assignments early',
    icon: IconBolt,
    color: 'blue',
    category: 'Efficiency',
    progress: 7,
    total: 10,
    completed: false,
    xp: 400,
    unlockedAt: null,
  },
  {
    id: 6,
    title: 'Knowledge Seeker',
    description: 'Read 50 educational articles',
    icon: IconBook,
    color: 'teal',
    category: 'Learning',
    progress: 32,
    total: 50,
    completed: false,
    xp: 300,
    unlockedAt: null,
  },
];

const leaderboard = [
  { rank: 1, name: 'Alex Johnson', xp: 2450, level: 12, avatar: null },
  { rank: 2, name: 'Sarah Chen', xp: 2380, level: 12, avatar: null },
  { rank: 3, name: 'Mike Rodriguez', xp: 2290, level: 11, avatar: null },
  { rank: 4, name: 'Emma Davis', xp: 2150, level: 11, avatar: null },
  { rank: 5, name: 'James Wilson', xp: 2050, level: 10, avatar: null },
  { rank: 6, name: 'Lisa Brown', xp: 1980, level: 10, avatar: null },
  { rank: 7, name: 'David Lee', xp: 1890, level: 10, avatar: null },
  { rank: 8, name: 'Anna Taylor', xp: 1820, level: 9, avatar: null },
];

const levelInfo = {
  currentLevel: 12,
  currentXP: 2450,
  nextLevelXP: 2700,
  totalXPForLevel: 250,
  earnedXPForLevel: 200,
};

export default function Achievements() {
  const [activeTab, setActiveTab] = useState('achievements');

  const completedAchievements = achievements.filter(a => a.completed);
  const inProgressAchievements = achievements.filter(a => !a.completed);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <IconCrown size={20} color="gold" />;
      case 2: return <IconMedal size={20} color="silver" />;
      case 3: return <IconAward size={20} color="#CD7F32" />;
      default: return <IconTrophy size={20} />;
    }
  };

  return (
    <StudentLayout>
      <div className="p-6 mt-[4rem]">
        <Group justify="space-between" align="flex-start" className="mb-6" wrap="wrap">
          <div className="flex-1 min-w-0">
            <Title order={2} className="mb-2">Achievements & Progress 🏆</Title>
            <Text c="dimmed" size="sm" className="break-words">
              Track your learning milestones and compete with classmates
            </Text>
          </div>
          <Group className="shrink-0 ml-4">
            <Badge size="lg" variant="light" color="purple">
              Level {levelInfo.currentLevel}
            </Badge>
            <Badge size="lg" variant="light" color="yellow">
              {completedAchievements.length} Unlocked
            </Badge>
          </Group>
        </Group>

        {/* Level Progress */}
        <Card withBorder p="lg" radius="md" className="mb-6">
          <Group justify="space-between" className="mb-4">
            <div>
              <Text fw={600} size="lg">Level {levelInfo.currentLevel}</Text>
              <Text c="dimmed" size="sm">
                {levelInfo.nextLevelXP - levelInfo.currentXP} XP to next level
              </Text>
            </div>
            <div className="text-right">
              <Text fw={600}>{levelInfo.currentXP} XP</Text>
              <Text c="dimmed" size="sm">Total Experience</Text>
            </div>
          </Group>
          <Progress 
            value={(levelInfo.earnedXPForLevel / levelInfo.totalXPForLevel) * 100} 
            color="purple" 
            size="lg" 
            radius="md"
          />
          <Group justify="space-between" className="mt-2">
            <Text size="xs" c="dimmed">Level {levelInfo.currentLevel}</Text>
            <Text size="xs" c="dimmed">Level {levelInfo.currentLevel + 1}</Text>
          </Group>
        </Card>

        <Tabs value={activeTab} onChange={(value) => setActiveTab(value || 'achievements')}>
          <Tabs.List className="mb-6">
            <Tabs.Tab value="achievements" leftSection={<IconTrophy size={16} />}>
              Achievements
            </Tabs.Tab>
            <Tabs.Tab value="leaderboard" leftSection={<IconUsers size={16} />}>
              Leaderboard
            </Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="achievements">
            <Grid>
              <Grid.Col span={{ base: 12, md: 8 }}>
                {/* Completed Achievements */}
                <div className="mb-6">
                  <Text fw={600} size="lg" className="mb-4">Unlocked Achievements</Text>
                  <SimpleGrid cols={{ base: 1, sm: 2 }}>
                    {completedAchievements.map((achievement) => (
                      <Card
                        key={achievement.id}
                        withBorder
                        p="lg"
                        radius="md"
                        className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200 dark:border-yellow-700"
                      >
                        <Group justify="space-between" className="mb-4">
                          <ThemeIcon size={48} radius="md" variant="light" color={achievement.color}>
                            <achievement.icon size={24} />
                          </ThemeIcon>
                          <Badge variant="light" color="green" size="sm">
                            Unlocked
                          </Badge>
                        </Group>

                        <Text fw={600} size="lg" className="mb-2">
                          {achievement.title}
                        </Text>
                        
                        <Text c="dimmed" size="sm" className="mb-4">
                          {achievement.description}
                        </Text>

                        <Group justify="space-between">
                          <Text size="sm" fw={500} c="green">
                            +{achievement.xp} XP
                          </Text>
                          <Text size="xs" c="dimmed">
                            Unlocked {new Date(achievement.unlockedAt!).toLocaleDateString()}
                          </Text>
                        </Group>
                      </Card>
                    ))}
                  </SimpleGrid>
                </div>

                {/* In Progress Achievements */}
                <div>
                  <Text fw={600} size="lg" className="mb-4">In Progress</Text>
                  <SimpleGrid cols={{ base: 1, sm: 2 }}>
                    {inProgressAchievements.map((achievement) => (
                      <Card key={achievement.id} withBorder p="lg" radius="md">
                        <Group justify="space-between" className="mb-4">
                          <ThemeIcon size={48} radius="md" variant="light" color={achievement.color}>
                            <achievement.icon size={24} />
                          </ThemeIcon>
                          <Badge variant="light" color={achievement.color} size="sm">
                            {achievement.category}
                          </Badge>
                        </Group>

                        <Text fw={600} size="lg" className="mb-2">
                          {achievement.title}
                        </Text>
                        
                        <Text c="dimmed" size="sm" className="mb-4">
                          {achievement.description}
                        </Text>

                        <div className="mb-4">
                          <Group justify="space-between" className="mb-2">
                            <Text size="sm">Progress</Text>
                            <Text size="sm" fw={500}>
                              {achievement.progress}/{achievement.total}
                            </Text>
                          </Group>
                          <Progress 
                            value={(achievement.progress / achievement.total) * 100} 
                            color={achievement.color} 
                            size="sm" 
                          />
                        </div>

                        <Group justify="space-between">
                          <Text size="sm" fw={500} c="purple">
                            +{achievement.xp} XP
                          </Text>
                          <Text size="xs" c="dimmed">
                            {Math.round((achievement.progress / achievement.total) * 100)}% complete
                          </Text>
                        </Group>
                      </Card>
                    ))}
                  </SimpleGrid>
                </div>
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 4 }}>
                {/* Achievement Stats */}
                <Card withBorder p="lg" radius="md" className="mb-6">
                  <Text fw={600} className="mb-4">Achievement Stats</Text>
                  <Stack gap="md">
                    <Group justify="space-between">
                      <Text size="sm">Total Achievements</Text>
                      <Text size="sm" fw={600}>{achievements.length}</Text>
                    </Group>
                    <Group justify="space-between">
                      <Text size="sm">Unlocked</Text>
                      <Text size="sm" fw={600} c="green">{completedAchievements.length}</Text>
                    </Group>
                    <Group justify="space-between">
                      <Text size="sm">In Progress</Text>
                      <Text size="sm" fw={600} c="orange">{inProgressAchievements.length}</Text>
                    </Group>
                    <Group justify="space-between">
                      <Text size="sm">Completion Rate</Text>
                      <Text size="sm" fw={600} c="purple">
                        {Math.round((completedAchievements.length / achievements.length) * 100)}%
                      </Text>
                    </Group>
                  </Stack>
                </Card>

                {/* Recent Unlocks */}
                <Card withBorder p="lg" radius="md">
                  <Text fw={600} className="mb-4">Recent Unlocks</Text>
                  <Stack gap="sm">
                    {completedAchievements.slice(0, 3).map((achievement) => (
                      <Group key={achievement.id}>
                        <ThemeIcon size={32} variant="light" color={achievement.color}>
                          <achievement.icon size={16} />
                        </ThemeIcon>
                        <div>
                          <Text size="sm" fw={500}>{achievement.title}</Text>
                          <Text size="xs" c="dimmed">
                            {new Date(achievement.unlockedAt!).toLocaleDateString()}
                          </Text>
                        </div>
                      </Group>
                    ))}
                  </Stack>
                </Card>
              </Grid.Col>
            </Grid>
          </Tabs.Panel>

          <Tabs.Panel value="leaderboard">
            <Grid>
              <Grid.Col span={{ base: 12, md: 8 }}>
                <Card withBorder p="lg" radius="md">
                  <Text fw={600} size="lg" className="mb-4">Class Leaderboard</Text>
                  <Stack gap="md">
                    {leaderboard.map((student) => (
                      <div
                        key={student.rank}
                        className={`flex items-center space-x-4 p-4 rounded-lg ${
                          student.name === 'Alex Johnson' 
                            ? 'bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700' 
                            : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                        }`}
                      >
                        <div className="flex items-center justify-center w-8 h-8">
                          {getRankIcon(student.rank)}
                        </div>
                        <Avatar size="md" radius="xl">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </Avatar>
                        <div className="flex-1">
                          <Group justify="space-between">
                            <div>
                              <Text fw={500}>{student.name}</Text>
                              <Text size="sm" c="dimmed">Level {student.level}</Text>
                            </div>
                            <div className="text-right">
                              <Text fw={600}>{student.xp.toLocaleString()} XP</Text>
                              <Badge variant="light" color="purple" size="sm">
                                #{student.rank}
                              </Badge>
                            </div>
                          </Group>
                        </div>
                      </div>
                    ))}
                  </Stack>
                </Card>
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 4 }}>
                {/* My Rank */}
                <Card withBorder p="lg" radius="md" className="mb-6">
                  <Text fw={600} className="mb-4">My Ranking</Text>
                  <Center>
                    <RingProgress
                      size={120}
                      thickness={12}
                      sections={[
                        { value: 85, color: 'purple' },
                      ]}
                      label={
                        <Center>
                          <div className="text-center">
                            <Text fw={700} size="lg">#1</Text>
                            <Text size="xs" c="dimmed">Rank</Text>
                          </div>
                        </Center>
                      }
                    />
                  </Center>
                  <Group justify="space-between" className="mt-4">
                    <div className="text-center">
                      <Text fw={600} c="purple">2,450</Text>
                      <Text size="xs" c="dimmed">XP</Text>
                    </div>
                    <div className="text-center">
                      <Text fw={600} c="green">12</Text>
                      <Text size="xs" c="dimmed">Level</Text>
                    </div>
                  </Group>
                </Card>

                {/* Weekly Challenge */}
                <Card withBorder p="lg" radius="md">
                  <Text fw={600} className="mb-4">Weekly Challenge</Text>
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Group>
                      <ThemeIcon size={32} variant="light" color="blue">
                        <IconClock size={16} />
                      </ThemeIcon>
                      <div>
                        <Text size="sm" fw={500}>Study Marathon</Text>
                        <Text size="xs" c="dimmed">Study 20 hours this week</Text>
                      </div>
                    </Group>
                    <Progress value={75} color="blue" size="sm" className="mt-3" />
                    <Text size="xs" c="dimmed" className="mt-1">15/20 hours completed</Text>
                  </div>
                </Card>
              </Grid.Col>
            </Grid>
          </Tabs.Panel>
        </Tabs>
      </div>
    </StudentLayout>
  );
}
