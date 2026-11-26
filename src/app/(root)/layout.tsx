import "../globals.css";

/** 根目錄 / 專用的 layout（只負責轉到對應語系） */
export default function RootRedirectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
