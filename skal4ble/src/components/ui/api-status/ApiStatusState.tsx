"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface ApiStatusStateProps {
  loading?: boolean;
  error?: string | null;
  loadingText?: string;
  onRetry?: () => void;
}

export function ApiStatusState({
  loading = false,
  error = null,
  loadingText = "Carregando projetos",
  onRetry,
}: ApiStatusStateProps) {
  if (!loading && !error) return null;

  if (loading) {
    return (
      <div
        key="api-loading"
        className="panel-enter api-status-row api-status-text api-status-loading py-4"
        role="status"
        aria-live="polite"
      >
        <Loader2
          size={28}
          strokeWidth={2.4}
          className="api-status-spinner"
          aria-hidden="true"
        />
        <span className="api-status-dots">{loadingText}</span>
      </div>
    );
  }

  return (
    <div
      key="api-error"
      className="panel-enter flex flex-col items-start justify-center gap-4 py-4"
      role="alert"
      aria-live="assertive"
    >
      <p className="api-status-text">{error}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="big-button"
          style={{ width: "fit-content", padding: "0.55rem 1.5rem" }}
        >
          Tentar Novamente
        </button>
      )}
    </div>
  );
}
