export const redirect = (ev: React.ChangeEvent<HTMLInputElement>, redirectUrl: string, params: Record<string, string>) => {
    const url = new URL(redirectUrl);
    const currentParams = new URLSearchParams(url.search);
    Object.entries(params).forEach(([key, value]) => {
      currentParams.set(key, value);
    });
    url.search = currentParams.toString();
    window.location.href = url.toString();
  }