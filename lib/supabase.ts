import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
// Support service role key, publishable key, or standard anon key
const supabaseKey = 
  process.env.SUPABASE_SERVICE_ROLE_KEY || 
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 
  "";

// Detect if placeholder values are present in .env and treat them as unconfigured
const isPlaceholder = 
  supabaseUrl.includes("your-project-id") || 
  supabaseKey.includes("sb_publishable_uu2MN7ZM22Mfy") || 
  supabaseKey.includes("sb_secret_Mq7Tz");

const isConfigured = supabaseUrl && supabaseKey && !isPlaceholder;

// Helper to construct a chainable recursive proxy when keys are not configured.
// This prevents method chaining crashes (e.g. supabase.from().upsert()) by resolving the promise chain safely.
const createChainableMock = (): any => {
  const handler = () => {
    return new Proxy({} as any, {
      get(target, prop) {
        if (prop === "then") {
          return (resolve: any) => {
            resolve({
              data: null,
              error: new Error("Supabase environment parameters are not configured.")
            });
          };
        }
        return handler;
      }
    });
  };
  return new Proxy({} as any, {
    get(target, prop) {
      return handler;
    }
  });
};

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : createChainableMock();
