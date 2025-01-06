import { useCallback, useEffect, useRef } from "react";

const useAutoLogout = (timeout = 60000) => {
  const timerRef = useRef<number | null>(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      handleLogout();
    }, timeout);
  }, [timeout]);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    localStorage.removeItem("selectedBeneficiary");

    window.location.replace("/login");
  };

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const isAuthOrOnboardingPage = () => {
    const authPaths = ["/login", "/accept-invite"];
    const currentPath = window.location.pathname;
    return authPaths.some((path) => currentPath.startsWith(path));
  };

  useEffect(() => {
    const handleActivity = () => resetTimer();

    if (!isAuthOrOnboardingPage()) {
      const events = ["mousemove", "keydown", "click", "scroll"];
      events.forEach((event) => window.addEventListener(event, handleActivity));
      resetTimer();

      return () => {
        events.forEach((event) =>
          window.removeEventListener(event, handleActivity)
        );
        clearTimer();
      };
    } else {
      clearTimer();
    }
  }, [resetTimer, timeout]);

  useEffect(() => {
    const handleRouteChange = () => {
      if (isAuthOrOnboardingPage()) {
        clearTimer();
      } else {
        resetTimer();
      }
    };

    window.addEventListener("popstate", handleRouteChange);

    return () => {
      window.removeEventListener("popstate", handleRouteChange);
    };
  }, [resetTimer, timeout]);

  return null;
};

export default useAutoLogout;
