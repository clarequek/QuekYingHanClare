module.exports = ({ config }) => {
  const previewOrigin = process.env.FIGMA_PUBLIC_URL;

  if (!process.env.FIGMA || !previewOrigin) {
    return config;
  }

  return {
    ...config,
    extra: {
      ...config.extra,
      router: {
        ...config.extra?.router,
        origin: previewOrigin,
      },
    },
  };
};
