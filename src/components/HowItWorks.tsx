import { howItWorksSteps } from "@/lib/content/services";

export function HowItWorks() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      {howItWorksSteps.map((step, index) => (
        <div
          key={step.title}
          className="rounded-md border border-border-subtle bg-surface-card p-6 shadow-sm"
        >
          <p className="font-display text-display-m leading-none text-accent-primary">
            {index + 1}
          </p>
          <h3 className="mt-3 font-display text-heading-m text-text-primary">{step.title}</h3>
          <p className="mt-2 text-body-s leading-body text-text-secondary">{step.description}</p>
        </div>
      ))}
    </div>
  );
}
