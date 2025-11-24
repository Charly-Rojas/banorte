// app/layout.tsx
import type { Metadata } from "next";
import "@radix-ui/themes/styles.css";
import "./globals.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGrip, faChartSimple } from '@fortawesome/free-solid-svg-icons'

import { Theme, Flex, Box, Text } from "@radix-ui/themes";
import Link from "next/link";
import { b } from "framer-motion/client";

export const metadata: Metadata = {
  title: "Banorte Dashboard",
  description: "Dashboard para la base de datos banorte",
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

const sidebarWidth = 300;



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/x-icon" href="/favicon.png" />
      </head>
      <body
        style={{ backgroundColor: "#f5f5f5" }}
      >
        <Theme
          appearance="light"    // <- theme claro
          accentColor="red"  // <- color principal tomato
          radius="large"
        >
          <Flex height="100vh" style={{ backgroundColor: "#f5f5f5" }}>
            {/* Sidebar */}
            <Box
              asChild
              width={`${sidebarWidth - 32}px`}
              p="5"
              position={"fixed"}
              height={"calc(100vh - 32px)"}
              style={{
                borderRight: "1px solid rgba(0,0,0,0.08)",
                // backgroundColor: "tomato",
                // color: "white",
                boxShadow: "0 0 6px 1px rgba(0,0,0,0.1)",
                backgroundColor: "#fff",
                margin: "16px",
                borderRadius: "16px",
              }}
            >
              <nav>
                <Text weight="bold" size="8" color="red">
                  <img src="/banorte-logo.png" alt="Banorte Logo" style={{ width: "200px", verticalAlign: "middle" }} />
                </Text>
                <Box mt="4">
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    <li style={{ marginBottom: 8 }}>
                      <Link href="/banorte" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <FontAwesomeIcon icon={faGrip} style={{ fontSize: "12px", height: "14px" }} />
                      <span>Dashboard</span>
                      </Link>
                    </li>
                    <li>
                      <Link href="/banorte/etl" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <FontAwesomeIcon icon={faChartSimple} style={{ fontSize: "12px", height: "14px" }} />
                        <span>ETL & Logs</span>
                      </Link>
                    </li>
                  </ul>
                </Box>
              </nav>
            </Box>

            {/* Contenido */}
            <Box
              flexGrow="1"
              p="4"
              pt={"5"}
              ml={`${sidebarWidth}px`}  
              style={{
                // backgroundColor: "#fff",
              }}
            >
              {children}
            </Box>
          </Flex>
        </Theme>
      </body>
    </html>
  );
}
