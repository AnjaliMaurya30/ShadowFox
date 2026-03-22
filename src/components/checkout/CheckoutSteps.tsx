const steps = [
  { id: 1, label: 'Shipping details' },
  { id: 2, label: 'Delivery & payment' },
  { id: 3, label: 'Review order' },
];

type CheckoutStepsProps = {
  activeStep: number;
};

const CheckoutSteps = ({ activeStep }: CheckoutStepsProps) => (
  <div className="soft-card p-5 sm:p-6">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      {steps.map((step, index) => {
        const isActive = activeStep === step.id;
        const isComplete = activeStep > step.id;

        return (
          <div key={step.id} className="flex flex-1 items-center gap-4">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold transition ${
                isComplete
                  ? 'bg-[var(--brand)] text-white'
                  : isActive
                    ? 'bg-[rgba(176,108,93,0.14)] text-[var(--brand-deep)]'
                    : 'bg-[rgba(109,97,89,0.1)] text-stone-500'
              }`}
            >
              {step.id}
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Step {step.id}</p>
              <p className={`text-sm font-semibold ${isActive || isComplete ? 'text-stone-900' : 'text-stone-500'}`}>
                {step.label}
              </p>
            </div>
            {index < steps.length - 1 ? (
              <div className={`hidden h-px flex-1 sm:block ${activeStep > step.id ? 'bg-[var(--brand)]' : 'bg-stone-200'}`} />
            ) : null}
          </div>
        );
      })}
    </div>
  </div>
);

export default CheckoutSteps;
