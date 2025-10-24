import * as Sentry from "@sentry/react";
import { BrowserRouter } from "react-router-dom";

import { useEffect } from "react";
import { clarity } from "react-microsoft-clarity";
import { AppSidebar } from "./components/app-sidebar";
import { Appbar } from "./components/appbar";
import { SidebarLayout } from "./components/ui/sidebar";
import { Router } from "./router";

const account = {
  id: "123",
  name: "Mateus",
  email: "mateus@jstack.com.br",
};

export function App() {
  useEffect(() => {
    if (import.meta.env.PROD) {
      Sentry.setUser({
        id: account.id,
        email: account.email,
      });

      if (clarity.hasStarted()) {
        clarity.identify(account.id, { email: account.email });
      }
    }

    // logout
    // Sentry.setUser(null);
  }, []);

  return (
    <BrowserRouter>
      <SidebarLayout>
        <AppSidebar />

        <div className="w-full bg-background">
          <Appbar />

          <main className="w-full">
            <Router />
          </main>
        </div>
      </SidebarLayout>
    </BrowserRouter>
  );
}
