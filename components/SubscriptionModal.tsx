'use client';

import {
  Modal,
  Text,
  Title,
  Group,
  Button,
  Badge,
  SimpleGrid,
  Card,
  ThemeIcon,
  Stack,
  List,
  Center,
} from '@mantine/core';
import {
  IconCheck,
  IconStar,
  IconRocket,
  IconCrown,
  IconX,
} from '@tabler/icons-react';

interface SubscriptionModalProps {
  opened: boolean;
  onClose: () => void;
  userType: 'student' | 'teacher';
}

const studentPlans = [
  {
    name: 'Basic',
    price: '$9.99',
    period: 'month',
    color: 'blue',
    icon: IconStar,
    features: [
      'Access to all courses',
      'Basic AI homework help',
      'Progress tracking',
      'Mobile app access',
      'Email support',
    ],
    limitations: [
      'Limited AI usage (50/month)',
      'Basic analytics',
    ],
  },
  {
    name: 'Premium',
    price: '$19.99',
    period: 'month',
    color: 'purple',
    icon: IconRocket,
    popular: true,
    features: [
      'Everything in Basic',
      'Unlimited AI assistance',
      'Advanced study plans',
      'Personalized learning paths',
      'Priority support',
      'Offline access',
      'Advanced analytics',
    ],
    limitations: [],
  },
  {
    name: 'Pro',
    price: '$29.99',
    period: 'month',
    color: 'yellow',
    icon: IconCrown,
    features: [
      'Everything in Premium',
      'One-on-one tutoring sessions',
      'Custom learning materials',
      'Parent progress reports',
      'Exam preparation tools',
      'Career guidance',
      '24/7 support',
    ],
    limitations: [],
  },
];

const teacherPlans = [
  {
    name: 'Educator',
    price: '$29.99',
    period: 'month',
    color: 'blue',
    icon: IconStar,
    features: [
      'Up to 100 students',
      'Basic AI tools',
      'Class management',
      'Grade tracking',
      'Parent communication',
      'Basic analytics',
    ],
    limitations: [
      'Limited AI generations (100/month)',
      'Basic reporting',
    ],
  },
  {
    name: 'Professional',
    price: '$59.99',
    period: 'month',
    color: 'purple',
    icon: IconRocket,
    popular: true,
    features: [
      'Up to 300 students',
      'Unlimited AI tools',
      'Advanced lesson planning',
      'Automated grading',
      'Detailed analytics',
      'Custom assessments',
      'Priority support',
    ],
    limitations: [],
  },
  {
    name: 'Institution',
    price: '$99.99',
    period: 'month',
    color: 'yellow',
    icon: IconCrown,
    features: [
      'Unlimited students',
      'All AI features',
      'Multi-class management',
      'Advanced reporting',
      'API access',
      'Custom integrations',
      'Dedicated support',
      'Training sessions',
    ],
    limitations: [],
  },
];

export default function SubscriptionModal({ opened, onClose, userType }: SubscriptionModalProps) {
  const plans = userType === 'student' ? studentPlans : teacherPlans;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={
        <Group>
          <ThemeIcon size={32} radius="md" variant="light" color="purple">
            <IconRocket size={16} />
          </ThemeIcon>
          <div>
            <Title order={3}>Upgrade Your Plan</Title>
            <Text size="sm" c="dimmed">
              Unlock all features and boost your {userType === 'student' ? 'learning' : 'teaching'} experience
            </Text>
          </div>
        </Group>
      }
      size="xl"
      centered
      zIndex={9999}
      overlayProps={{
        backgroundOpacity: 0.6,
        blur: 3,
      }}
    >
      <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
        <Group>
          <ThemeIcon size={32} variant="light" color="yellow">
            <IconStar size={16} />
          </ThemeIcon>
          <div>
            <Text fw={600} c="yellow.7">Trial Ending Soon!</Text>
            <Text size="sm" c="dimmed">
              Your free trial expires in 5 days. Choose a plan to continue enjoying all features.
            </Text>
          </div>
        </Group>
      </div>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
        {plans.map((plan, index) => (
          <Card
            key={index}
            withBorder
            p="lg"
            radius="md"
            className={`relative hover:shadow-lg transition-shadow ${
              plan.popular ? 'border-purple-300 dark:border-purple-600' : ''
            }`}
          >
            {plan.popular && (
              <Badge
                variant="filled"
                color="purple"
                size="sm"
                className="absolute -top-2 left-1/2 transform -translate-x-1/2"
              >
                Most Popular
              </Badge>
            )}

            <Center className="mb-4">
              <ThemeIcon size={48} radius="md" variant="light" color={plan.color}>
                <plan.icon size={24} />
              </ThemeIcon>
            </Center>

            <Center className="mb-4">
              <div className="text-center">
                <Text fw={700} size="xl">{plan.name}</Text>
                <Group justify="center" gap="xs" className="mt-2">
                  <Text fw={700} size="2xl" c={plan.color}>
                    {plan.price}
                  </Text>
                  <Text c="dimmed" size="sm">
                    /{plan.period}
                  </Text>
                </Group>
              </div>
            </Center>

            <Stack gap="xs" className="mb-4">
              {plan.features.map((feature, featureIndex) => (
                <Group key={featureIndex} gap="xs">
                  <ThemeIcon size={16} radius="xl" variant="light" color="green">
                    <IconCheck size={12} />
                  </ThemeIcon>
                  <Text size="sm">{feature}</Text>
                </Group>
              ))}
              {plan.limitations.map((limitation, limitIndex) => (
                <Group key={limitIndex} gap="xs">
                  <ThemeIcon size={16} radius="xl" variant="light" color="red">
                    <IconX size={12} />
                  </ThemeIcon>
                  <Text size="sm" c="dimmed">{limitation}</Text>
                </Group>
              ))}
            </Stack>

            <Button
              fullWidth
              variant={plan.popular ? 'filled' : 'light'}
              color={plan.color}
              size="md"
              onClick={() => {
                // Handle subscription logic here
                onClose();
              }}
            >
              Choose {plan.name}
            </Button>
          </Card>
        ))}
      </SimpleGrid>

      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <Group justify="center">
          <Text size="sm" c="dimmed">
            All plans include a 30-day money-back guarantee
          </Text>
        </Group>
      </div>
    </Modal>
  );
}
