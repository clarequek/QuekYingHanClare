import { Stack } from 'expo-router';
import Head from 'expo-router/head';
import React from 'react';

import { SITE_TITLE } from '../_layout';

export default function Layout() {
  return (
    <>
      {/* Keeps the browser tab title set after the app takes over the page. */}
      <Head>
        <title>{SITE_TITLE}</title>
      </Head>
      <Stack
        screenOptions={{
          headerShown: false, // Disable header for a cleaner look
        }}
      >
        <Stack.Screen name="index" options={{ title: SITE_TITLE }} />
      </Stack>
    </>
  );
}
