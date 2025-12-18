'use client';

import * as React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import {
  requestMoreCredits,
  type RequestMoreCreditsState,
} from '../actions/request-more-credits';

type RequestMoreCreditsProps = {
  variant?: 'callout' | 'inline';
  limit?: number;
  used?: number;
  className?: string;
};

const initialState: RequestMoreCreditsState = {
  success: undefined,
  error: undefined,
};

export function RequestMoreCredits({
  variant = 'inline',
  limit,
  used,
  className,
}: RequestMoreCreditsProps) {
  const [state, formAction, pending] = React.useActionState(
    requestMoreCredits,
    initialState
  );

  if (variant === 'callout') {
    return (
      <form action={formAction} className={className}>
        <Alert className="max-w-2xl mx-auto">
          <AlertTitle>Search limit reached</AlertTitle>
          <AlertDescription className="space-y-2">
            <p>
              You&apos;ve used {used ?? 'all'} of your {limit ?? 10} free
              searches. This is alpha software with no paid plan yet.
            </p>
            <p>
              Click here to request more credits and we&apos;ll email you once
              they&apos;re granted.
            </p>
            <div className="flex items-center gap-3">
              <Button type="submit" disabled={pending}>
                {pending && <Spinner className="size-4" />}
                Request more credits
              </Button>
              {state.success && (
                <span className="text-sm text-emerald-600 dark:text-emerald-400">
                  {state.success}
                </span>
              )}
              {state.error && (
                <span className="text-sm text-destructive">{state.error}</span>
              )}
            </div>
          </AlertDescription>
        </Alert>
      </form>
    );
  }

  return (
    <form action={formAction} className={className}>
      <div className="flex items-center gap-3">
        <Button type="submit" size="sm" disabled={pending}>
          {pending && <Spinner className="size-4" />}
          Request more credits
        </Button>
        {state.success && (
          <span className="text-sm text-emerald-600 dark:text-emerald-400">
            {state.success}
          </span>
        )}
        {state.error && (
          <span className="text-sm text-destructive">{state.error}</span>
        )}
      </div>
    </form>
  );
}
