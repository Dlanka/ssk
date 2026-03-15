/**
 * Device information utility functions
 */

/**
 * Gets or creates a unique device ID stored in localStorage
 */
export const getDeviceId = (): string => {
  if (typeof window === "undefined") {
    return "";
  }

  const STORAGE_KEY = "device_id";
  let deviceId = localStorage.getItem(STORAGE_KEY);

  if (!deviceId) {
    // Generate a unique device ID
    deviceId = `device_${Date.now()}_${Math.random()
      .toString(36)
      .substring(2, 15)}`;
    localStorage.setItem(STORAGE_KEY, deviceId);
  }

  return deviceId;
};

/**
 * Detects the device type from user agent
 */
export const getDeviceType = (): string => {
  if (typeof window === "undefined") {
    return "unknown";
  }

  const userAgent = navigator.userAgent.toLowerCase();

  if (
    /mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
      userAgent
    )
  ) {
    if (/ipad/i.test(userAgent)) {
      return "tablet";
    }
    return "mobile";
  }

  if (/tablet|ipad|playbook|silk/i.test(userAgent)) {
    return "tablet";
  }

  if (/desktop|windows|mac|linux/i.test(userAgent)) {
    return "desktop";
  }

  return "unknown";
};

/**
 * Gets the user's IP address using a public API
 */
export const getIPAddress = async (): Promise<string> => {
  try {
    // Try multiple IP detection services for reliability
    const services = [
      "https://api.ipify.org?format=json",
      "https://api64.ipify.org?format=json",
      "https://ipapi.co/json",
    ];

    for (const service of services) {
      try {
        const response = await fetch(service, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();
          return data.ip || data.query || "";
        }
      } catch (error) {
        // Try next service if this one fails
        continue;
      }
    }

    return "";
  } catch (error) {
    console.error("Error fetching IP address:", error);
    return "";
  }
};

/**
 * Gets user location coordinates using Geolocation API
 */
export const getUserLocation = (): Promise<{
  latitude: number;
  longitude: number;
} | null> => {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => {
        // console.error("Error getting user location:", error);
        resolve(null);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
};

/**
 * Gets all device information in a single call
 */
export interface DeviceInfo {
  ip: string;
  deviceId: string;
  loginDevice: string;
  userLocation: string;
}

/**
 * Gets all device information (IP, device ID, device type, and location)
 * @returns Promise with device information object
 */
export const getDeviceInfo = async (): Promise<DeviceInfo> => {
  const [ip, location] = await Promise.all([getIPAddress(), getUserLocation()]);

  const deviceId = getDeviceId();
  const loginDevice = getDeviceType();
  const userLocation = location
    ? `${location.latitude},${location.longitude}`
    : "";

  return {
    ip: ip || "<IP>",
    deviceId: deviceId || "<deviceid>",
    loginDevice: loginDevice || "web",
    userLocation: userLocation || "<coordinations>",
  };
};
