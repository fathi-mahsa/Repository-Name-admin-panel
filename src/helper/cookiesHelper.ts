export const cookiesHelper = {
  set: (name: string, value: string, days?: number) => {
    let cookieStr = `${name}=${value}`;
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      cookieStr += `; expires=${date.toUTCString()}`;
    }
    cookieStr += `; path=/`;
    document.cookie = cookieStr;
  },

  get: (name: string): string | null => {
    const cookies = document.cookie.split("; ");
    for (const cookie of cookies) {
      const [key, val] = cookie.split("=");
      if (key === name) return val;
    }
    return null;
  },

  remove: (name: string) => {
    cookiesHelper.set(name, "", -1);
  },  
};   
