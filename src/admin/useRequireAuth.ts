import { createContext, createElement, useContext, useEffect, useRef, useState, type PropsWithChildren } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabaseClient";

const AdminAuthContext = createContext<boolean | null>(null);

export function AdminAuthProvider({
  checking,
  children,
}: PropsWithChildren<{ checking: boolean }>) {
  return createElement(AdminAuthContext.Provider, { value: checking }, children);
}

function useLocalAdminCheck(enabled: boolean) {
  const navigate = useNavigate();
  const location = useLocation();
  const navigateRef = useRef(navigate);
  navigateRef.current = navigate;
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!enabled) return;
    setChecking(true);

    let active = true;
    let requestVersion = 0;
    let refreshPromise: Promise<Session | null> | null = null;

    const isCurrent = (version: number) => active && version === requestVersion;
    const redirectToLogin = (version: number, adminRequired = false) => {
      if (!isCurrent(version)) return;
      setChecking(true);
      navigateRef.current("/login", {
        replace: true,
        state: { from: location.pathname, adminRequired },
      });
    };

    const refreshSession = () => {
      if (!refreshPromise) {
        refreshPromise = supabase.auth.refreshSession()
          .then(({ data, error }) => error ? null : data.session)
          .catch(() => null)
          .finally(() => {
            refreshPromise = null;
          });
      }
      return refreshPromise;
    };

    const verifyAdmin = async (session: Session | null, version: number) => {
      if (!isCurrent(version)) return;
      setChecking(true);

      if (!session) {
        redirectToLogin(version);
        return;
      }

      if (session.user.app_metadata?.role === "admin") {
        setChecking(false);
        return;
      }

      const refreshedSession = await refreshSession();
      if (!isCurrent(version)) return;

      if (refreshedSession?.user.app_metadata?.role === "admin") {
        setChecking(false);
      } else {
        redirectToLogin(version, true);
      }
    };

    const validateSession = (session: Session | null) => {
      const version = ++requestVersion;
      void verifyAdmin(session, version);
    };

    const initialVersion = ++requestVersion;
    void supabase.auth.getSession()
      .then(({ data, error }) => {
        if (!isCurrent(initialVersion)) return;
        if (error) {
          redirectToLogin(initialVersion);
          return;
        }
        void verifyAdmin(data.session, initialVersion);
      })
      .catch(() => redirectToLogin(initialVersion));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      validateSession(session);
    });

    return () => {
      active = false;
      requestVersion += 1;
      listener?.subscription.unsubscribe();
    };
  }, [enabled, location.pathname]);

  return checking;
}

export function useRequireAuth() {
  const inheritedChecking = useContext(AdminAuthContext);
  const localChecking = useLocalAdminCheck(inheritedChecking === null);
  return inheritedChecking ?? localChecking;
}
