import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Suspense, useReducer } from "react";
import Toggle from "./Toggle";

type Response = {
  user: {
    name: string;
  };
};

// const response = {
//   userName: "Mateus",
// } as unknown as Response;

export default function PasswordTab() {
  const [isVisible, toggleVisibility] = useReducer((state) => !state, false);

  return (
    <div className="space-y-2">
      {/* {response.user.name} */}
      <div className="space-y-1">
        <Label htmlFor="current">Current password</Label>
        <Input id="current" type="password" />
      </div>
      <div className="space-y-1">
        <Label htmlFor="new">New password</Label>
        <Input id="new" type="password" />
      </div>

      <Button onClick={toggleVisibility}>Toggle</Button>

      {isVisible && (
        <Suspense fallback={<span>carreganado...</span>}>
          <Toggle />
        </Suspense>
      )}
    </div>
  );
}
