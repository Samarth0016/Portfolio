/** Re-mounts on every navigation, so each page fades in once (150 ms). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
