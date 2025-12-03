"use client";

export function Empty({ title = "Nada por aqui", description }: { title?: string; description?: string }) {
  return (
    <div className="text-center text-neutral-500 py-8">
      <div className="font-medium">{title}</div>
      {description && <div className="text-sm mt-1">{description}</div>}
    </div>
  );
}

