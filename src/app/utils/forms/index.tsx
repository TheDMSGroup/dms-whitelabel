"use server";

const defaultFormAction = async (
  formData: FormData,
  _params?: Record<string, string>,
) => {
  const payload = Object.fromEntries(formData.entries());
  if (!payload.vehicleYear && !payload.year && !payload.gender) {
    console.log("[defaultFormAction] ignored empty payload");
    return;
  }

  console.log("[defaultFormAction] submitted:", payload);
};

const nextForm = async (
  formData: FormData,
  _params?: Record<string, string>,
) => {
  const payload = Object.fromEntries(formData.entries());
  if (!payload.vehicleYear && !payload.year && !payload.gender) {
    console.log("[nextForm] ignored empty payload");
    return;
  }

  console.log("[nextForm] submitted:", payload);
};

export { defaultFormAction, nextForm };
