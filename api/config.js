export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  return response.status(200).json({
    supabaseUrl: process.env.SUPABASE_URL || "",
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || ""
  });
}
