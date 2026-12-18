export const env = {
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL,

  posthogProjectToken: process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN,
  posthogHost: process.env.NEXT_PUBLIC_POSTHOG_HOST,

  mongodbUri: process.env.MONGODB_URI,
  cloudinaryUrl: process.env.CLOUDINARY_URL,
}
