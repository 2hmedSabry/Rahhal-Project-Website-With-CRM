import { UserProfile } from "@/components/auth/user-profile";

export default function ProfilePage() {
  // 
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#FF8605] to-[#0F253A] bg-clip-text text-transparent">
            Your Profile
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage your account information
          </p>
        </div>
        <UserProfile />
      </div>
    </div>
  );
}
