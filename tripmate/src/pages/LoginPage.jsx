import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { getTemplate } from "../services/templateService";
import Button from "../components/common/Button";
export default function LoginPage({ register = false }) {
  const [params] = useSearchParams();
  const path = params.get("returnTo") || "";
  const trip = path.startsWith("/trips/") && getTemplate(path.slice(7));
  const [notice, set] = useState("");
  const action = register ? "Create account" : "Login";
  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (
      register &&
      form.elements.confirm.value !== form.elements.password.value
    ) {
      form.elements.confirm.setCustomValidity("Passwords must match.");
      form.reportValidity();
      return;
    }
    set("Form validated. This demo does not create accounts or sign you in.");
    form.reset();
  }
  return (
    <div className="bg-[#f4f7f4] px-4 py-14">
      <form
        onSubmit={submit}
        onInput={(e) => {
          e.currentTarget.elements.confirm?.setCustomValidity("");
          set("");
        }}
        className="panels mx-auto flex max-w-md flex-col gap-5 text-sm font-medium"
      >
        <h1 className="text-brand">{action}</h1>
        <p className="font-normal text-muted">
          Demo only. Use sample credentials.
        </p>
        {trip && (
          <Link className="text-brand underline" to={path}>
            Return to {trip.destination}
          </Link>
        )}
        {register && (
          <label>
            Full name
            <input
              required
              name="name"
              autoComplete="name"
              pattern=".*\S.*"
              className="field mt-2"
            />
          </label>
        )}
        <label>
          Email
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            className="field mt-2"
          />
        </label>
        <label>
          Password
          <input
            required
            name="password"
            type="password"
            minLength={8}
            placeholder="At least 8 characters"
            autoComplete={register ? "new-password" : "current-password"}
            className="field mt-2"
          />
        </label>
        {register ? (
          <label>
            Confirm password
            <input
              required
              name="confirm"
              autoComplete="new-password"
              type="password"
              className="field mt-2"
            />
          </label>
        ) : (
          <div className="flex justify-between">
            <label>
              <input type="checkbox" className="accent-brand" /> Remember me
            </label>
            <Link to="/forgot-password" className="underline">
              Forgot password?
            </Link>
          </div>
        )}
        <Button>{action}</Button>
        {notice && <p role="status">{notice}</p>}
        <Link
          className="text-center text-brand underline"
          to={(register ? "/login" : "/register") + (trip ? "?" + params : "")}
        >
          {register ? "Already registered? Login" : "New to TripMate? Sign Up"}
        </Link>
      </form>
    </div>
  );
}
