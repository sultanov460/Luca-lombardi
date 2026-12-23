"use client";

import { Provider } from "react-redux";
import { store } from "@/store";
import { CookiesProvider } from "react-cookie";
import { StorePersistence } from "@/components/StorePersistence";

// Hydration must see the same empty store the server rendered, even if the
// saved cart has already been loaded by then.
const serverState = store.getState();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CookiesProvider>
      <Provider store={store} serverState={serverState}>
        <StorePersistence />
        {children}
      </Provider>
    </CookiesProvider>
  );
}
