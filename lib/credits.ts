import { supabaseAdmin } from "./supabase";

export async function getCredits(userId: string) {
  const { data, error } = await supabaseAdmin
    .from("users")
    .select("credits")
    .eq("id", userId)
    .single();

  if (error) return 0;
  return data?.credits ?? 0;
}

export async function deductCredits(userId: string, amount: number) {
  const { data, error } = await supabaseAdmin.rpc("deduct_credits", {
    user_id: userId,
    amount: amount
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function addCredits(userId: string, amount: number) {
  const { error } = await supabaseAdmin
    .from("users")
    .update({ credits: supabaseAdmin.rpc("increment", { amount }) })
    .eq("id", userId);

  if (error) throw new Error(error.message);
}
