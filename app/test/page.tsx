'use client';

import { Text, Title } from '@mantine/core';
import StudentLayout from '@/components/Layout/StudentLayout';

export default function Test() {
  return (
    <StudentLayout>
      <div className="p-6">
        <Title order={2}>Test Page</Title>
        <Text>This is a test page to verify the layout works correctly.</Text>
      </div>
    </StudentLayout>
  );
}
