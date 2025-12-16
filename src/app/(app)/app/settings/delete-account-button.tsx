'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { createAuthClient } from 'better-auth/react';
import { Button } from '@/components/ui/button';

const authClient = createAuthClient();

export function DeleteAccountButton() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const close = () => {
    if (busy) return;
    setOpen(false);
    setError(null);
  };

  const confirmDelete = async () => {
    setBusy(true);
    setError(null);
    const { error } = await authClient.deleteUser();
    if (error) {
      setError(error.message || 'Failed to delete account');
      setBusy(false);
      return;
    }
    setOpen(false);
    router.replace('/signup');
    router.refresh();
  };

  return (
    <div className="space-y-1">
      <Button
        variant="outline"
        className="w-full justify-start border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
        disabled={busy}
      >
        Delete account
      </Button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={close}
          role="presentation"
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-lg border bg-card shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-account-title"
            aria-describedby="delete-account-description"
          >
            <div className="space-y-3 px-5 py-4">
              <p id="delete-account-title" className="text-base font-semibold">
                Delete account?
              </p>
              <p
                id="delete-account-description"
                className="text-sm text-muted-foreground"
              >
                This will remove your account and all associated data. This
                action cannot be undone.
              </p>
              {error ? (
                <p className="text-xs text-destructive">{error}</p>
              ) : null}
            </div>
            <div className="flex items-center justify-end gap-2 border-t bg-muted/50 px-5 py-3">
              <Button
                variant="outline"
                onClick={close}
                disabled={busy}
                className="cursor-pointer disabled:cursor-not-allowed"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={confirmDelete}
                disabled={busy}
                className="cursor-pointer hover:bg-destructive/80 dark:hover:bg-destructive/70 disabled:cursor-not-allowed"
              >
                {busy ? 'Deleting...' : 'Yes, delete'}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
