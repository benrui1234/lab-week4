import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  const createSession = async (idToken: string) => {
  const res = await fetch("/api/auth/firebase", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to create session");
  }
};

  return (
    <div>
      <h1>hello world</h1>
      <Button
        variant="outline"
        className="bg-red-400 border-2 border-gray-700 hover:bg-red-200 cursor-pointer"
      >
        Button
      </Button>
    </div>
  );
}
