type UserProfile = {
  name: string;
  role: string;
};

interface HeaderProps {
  user: UserProfile;
}

export const Header = ({ user }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-20 bg-white border-b border-slate-200 shadow-sm">
      <div className="flex h-16 items-center justify-end px-6 md:px-8">
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-800">{user.name}</p>
            <p className="text-xs text-slate-400">{user.role}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white grid place-items-center font-semibold text-sm shadow-md shadow-brand-500/20">
            {user.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};
