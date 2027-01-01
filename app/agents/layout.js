/**
 * Layout for /agents/* pages.
 * These pages host the AiAgent component full-screen — no studio chrome needed.
 * The api key is available via the muapi_key cookie which StandaloneShell sets.
 */
export const metadata = {
  title: "Agent Chat — Auro Gen",
};

export default function AgentsLayout({ children }) {
  return (
    <div className="opengen-studio-shell w-full overflow-hidden bg-black">
      {children}
    </div>
  );
}
