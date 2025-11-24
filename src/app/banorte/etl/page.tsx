// app/banorte/etl/page.tsx
"use client";

import { useState } from "react";
import { Box, Button, Card, Flex, Heading, Spinner, Text } from "@radix-ui/themes";
import { motion } from "framer-motion";

interface EtlResult {
  success: boolean;
  steps: {
    extract: { code: number | null; stdout: string; stderr: string };
    pipeline: { code: number | null; stdout: string; stderr: string };
  };
}

export default function EtlPage() {
  const [running, setRunning] = useState(false);
  const [etlResult, setEtlResult] = useState<EtlResult | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  async function runEtl() {
    setRunning(true);
    setEtlResult(null);
    try {
      const res = await fetch("/api/banorte/run-etl", { method: "POST" });
      const json = await res.json();
      setEtlResult(json);
      await loadLogs(); // cargar logs después de correr
    } finally {
      setRunning(false);
    }
  }

  async function loadLogs() {
    setLoadingLogs(true);
    try {
      const res = await fetch("/api/banorte/logs");
      const json = await res.json();
      setLogs(json.lines ?? []);
    } finally {
      setLoadingLogs(false);
    }
  }

  return (
    <Flex direction="column" gap="4">
      <Heading size="6">ETL & Logs</Heading>

      <Flex gap="3">
        <Card
          style={{ padding: "24px" }}
        >
          <Text size="2" color="gray">
            ETL: Extracción, Transformación y Carga de datos. <br /> 
            Al dar clic en "Ejecutar ETL", se realiza el siguiente proceso: <br />
            1. <strong>Extracción:</strong> Se descarga el archivo CSV comprimido desde el sitio de INEGI. <br />
            2. <strong>Transformación y Carga:</strong> Se procesa el archivo CSV para adecuarlo al esquema de la base de datos y se carga en la tabla "servicios". <br />
          </Text>
          <Flex align="center" gap="3" mt={"4"}>
            <Button onClick={runEtl} disabled={running}>
              {running ? "Ejecutando ETL…" : "Ejecutar ETL"}
            </Button>
            {running && <Spinner />}
          </Flex>
        </Card>

        <Button variant="outline" onClick={loadLogs} disabled={loadingLogs}>
          {loadingLogs ? "Cargando logs…" : "Refrescar logs"}
        </Button>
      </Flex>

      {etlResult && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card>
            <Text weight="bold">Resultado ETL</Text>
            <pre style={{ whiteSpace: "pre-wrap", fontSize: 12 }}>
{JSON.stringify(etlResult, null, 2)}
            </pre>
          </Card>
        </motion.div>
      )}

      <Card
        style={{ padding: "24px" }}
      >
        <Text weight="bold">Logs (app.log)</Text>
        <Box
          mt="2"
          style={{
            maxHeight: 400,
            overflowY: "auto",
            background: "rgba(0,0,0,0.05)",
            padding: 8,
            fontFamily: "monospace",
            fontSize: 12,
          }}
        >
          {logs.map((line, idx) => (
            <div key={idx}>{line}</div>
          ))}
        </Box>
      </Card>
    </Flex>
  );
}
