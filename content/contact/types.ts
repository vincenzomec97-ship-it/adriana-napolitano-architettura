export type ContactOption = Readonly<{
  label: string;
  value: string;
}>;

export type ContactContent = Readonly<{
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  preparation: {
    title: string;
    introduction: string;
    items: readonly {
      number: string;
      title: string;
      description: string;
    }[];
  };
  form: {
    eyebrow: string;
    title: string;
    description: string;
    requestTypes: readonly ContactOption[];
    projectPhases: readonly ContactOption[];
    budgets: readonly ContactOption[];
    timings: readonly ContactOption[];
  };
  nextSteps: {
    title: string;
    items: readonly {
      number: string;
      title: string;
      description: string;
    }[];
  };
  directContact: {
    title: string;
    description: string;
  };
}>;
