"use client";

import { Button } from "@/components/ui/button";
import AuthDialog from "@/components/ui/ezryuicomponents/AuthDialog";

import { useState } from "react";
import { authClient } from "@/src/lib/auth-client";

export default function AccountManagement(){
    const [authOpen, setAuthOpen] = useState(false);
    const { data: session, isPending } = authClient.useSession();

    return(
        <div>
          {isPending ? (
                  <Button disabled>
                      Loading...
                  </Button>
              ) : session ? (
                  <div className="flex items-center gap-3">
                      <span>
                          Welcome, {session.user.name}
                      </span>

                      <Button
                          variant="outline"
                          onClick={() => authClient.signOut()}
                      >
                          Logout
                      </Button>
                  </div>
              ) : (
                  <Button onClick={() => setAuthOpen(true)}>
                      Login
                  </Button>
              )}

          <AuthDialog
              open={authOpen}
              onOpenChange={setAuthOpen}
          />
        </div>
    );
}