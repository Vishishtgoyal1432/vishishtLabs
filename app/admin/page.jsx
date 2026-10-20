
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await auth();

  // Check 1: Is the user logged in?
  if (!session?.user) {
    redirect("/admin/login");
  }

  // Check 2: Is the user an admin?
  if (session.user.role !== "admin") {
    redirect("/");
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-semibold">
          VishishtLabs Admin
        </h1>

        <p className="mt-3 text-[#A1A1AA]">
          Welcome, {session.user.name}!
        </p>

        <p className="mt-2 text-sm text-green-400">
          You are authenticated as an admin.
        </p>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin/login" });
          }}
          className="mt-8"
        >
          <button
            type="submit"
            href="/dashboard"
            className="rounded-lg bg-blue-600 px-5 py-3 hover:bg-blue-500"
          >
            Dashboard
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 hover:bg-blue-500"
          >
            Sign out
          </button>
        </form>
      </div>
    </main>
  );
}


// import { auth } from "@/auth";
// import { redirect } from "next/navigation";

// export default async function AdminPage() {
//   const session = await auth();

//   if (!session?.user) {
//     redirect("/admin/login");
//   }

//   if (session.user.role !== "admin") {
//     redirect("/");
//   }

//   redirect("/dashboard");
// }