'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Center, Loader } from '@mantine/core';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    const student = localStorage.getItem('student');
    if (student) {
      router.push('/dashboard');
    } else {
      router.push('/login');
    }
  }, [router]);

  return (
    <Center style={{ height: '100vh' }}>
      <Loader size="lg" />
    </Center>
  );
}
