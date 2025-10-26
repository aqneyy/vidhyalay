import "./globals.css";
import AuthProvider from "./context/AuthContext";
import type { ReactNode } from "react";

export const metadata = {
  title: "Vidhyalay",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}


// import "./globals.css";
// import AuthProvider from "./context/AuthContext";

// export const metadata = {
//   title: "Vidhyalay",
// };

// export default function RootLayout({children}) {
//   return (
//     <html lang="en">
//       <body>
//         <AuthProvider>{children}</AuthProvider>
//       </body>
//     </html>
//   );
// }
