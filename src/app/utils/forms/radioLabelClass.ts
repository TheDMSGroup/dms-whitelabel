export const radioLabelClass = (selected: string | null, value: string): string =>
  `cursor-pointer flex justify-center w-full min-w-[250px] px-4 py-6 text-xl font-medium transition-colors border-2 ${
    selected === value
      ? 'bg-[var(--mainColor)] border-[var(--mainColor)] text-white'
      : 'bg-[var(--radioButtonColor)] border-[var(--radioButtonColor)] text-[var(--mainColor)] hover:border-[var(--mainColor)]'
  }`;
