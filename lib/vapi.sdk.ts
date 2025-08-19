import Vapi from '@vapi-ai/web';

if (!process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN) {
  throw new Error("VAPI Web Token is missing! Check your .env file.");
}

export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN!);

