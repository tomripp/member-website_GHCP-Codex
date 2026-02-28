import { ReactNode } from "react";

export function AuthCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card authCard">
      <h1>{title}</h1>
      {children}
    </div>
  );
}
