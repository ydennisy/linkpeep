'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { createAuthClient } from 'better-auth/react';
import { Button } from '@/components/ui/button';

const authClient = createAuthClient();

export function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleLogout = async () => {
    setBusy(true);
    setError(null);
    const { error } = await authClient.signOut();
    if (error) {
      setError(error.message || 'Failed to log out');
      setBusy(false);
      return;
    }
    router.replace('/login');
    router.refresh();
  };

  return (
    <div className="space-y-1">
      <Button
        onClick={handleLogout}
        disabled={busy}
        variant="outline"
        className="w-full justify-start"
      >
        {busy ? 'Logging out...' : 'Logout'}
      </Button>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
