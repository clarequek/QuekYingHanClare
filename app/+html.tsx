import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

// Root HTML for the static web export: language, title and description for
// search engines and link previews.
export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <title>Clare Quek · Product, data and flowers</title>
        <meta
          name="description"
          content="Clare Quek's little corner of the internet: a Business Analytics student in Singapore writing about product management internships, projects and what products can learn from flowers."
        />
        <meta property="og:title" content="Clare Quek · Product, data and flowers" />
        <meta
          property="og:description"
          content="Product management internships, projects and the occasional flower arrangement."
        />
        <meta name="theme-color" content="#C9705A" />
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
