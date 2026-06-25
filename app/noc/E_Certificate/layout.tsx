export default function ECertificateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        minHeight: "100vh",
        background: "#525659",
        position: "relative",
      }}
    >
      {children}
    </div>
  );
}
