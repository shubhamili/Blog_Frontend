import type { ReactNode } from "react";
import Brand from "../components/Brand";

export default function AuthLayout({ children, signup = false }: { children: ReactNode; signup?: boolean }) {
  return (
    <main className="auth">
      <aside className="cover">
        <Brand />
        <p>Every voice has<br /><em>a story.</em></p>
      </aside>
      <section className="account">
        <div>
          <h1>{signup ? "Create an account" : "Welcome back"}</h1>
          <p>{signup ? "Join Blogify to read, write, and follow authors." : "Sign in to pick up where you left off."}</p>
          {children}
        </div>
      </section>
    </main>
  );
}
