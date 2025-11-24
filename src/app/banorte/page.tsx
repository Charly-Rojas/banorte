// src/app/banorte/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Box,
    Card,
    Flex,
    Text,
    Table,
    Spinner,
    Heading,
    TextField,
    Button,
    Callout,
    Badge,
} from "@radix-ui/themes";
import { motion } from "framer-motion";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";
import { Cross2Icon } from "@radix-ui/react-icons";

interface ServicioRow {
    date_id: string;
    period_start_date: string; // YYYY-MM-DD
    year: number;
    month: number;
    quincena: number;
    // el resto de campos de servicio vienen del backend (nombres largos)
    [key: string]: string | number | null;
}

interface Metrics {
    total_rows: number;
    min_date: string; // YYYY-MM-DD
    max_date: string;
    min_year: number;
    max_year: number;
}

// Campos base que NO son servicios
const BASE_FIELDS = new Set([
    "date_id",
    "period_start_date",
    "year",
    "month",
    "quincena",
]);

// Paleta de colores para las líneas del gráfico
const SERVICE_COLORS = [
    "#2563eb", // azul
    "#16a34a", // verde
    "#dc2626", // rojo
    "#d97706", // naranja
    "#7c3aed", // morado
    "#0d9488", // teal
    "#db2777", // rosa
    "#6b7280", // gris
    "#22c55e", // verde claro
    "#f97316", // naranja claro
];

function toServiceLabel(key: string): string {
    // Convierte "servicio_de_lavanderia" -> "Servicio De Lavanderia"
    return key
        .replace(/_/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

function deriveAvailableServices(rows: ServicioRow[]): string[] {
    if (!rows || rows.length === 0) return [];
    const first = rows[0];
    return Object.keys(first).filter((k) => !BASE_FIELDS.has(k));
}

interface EnhancedServicesTableProps {
    data: ServicioRow[];
    selectedServices: string[];
}

function EnhancedServicesTable({ data, selectedServices }: EnhancedServicesTableProps) {
    const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
    const [search, setSearch] = useState("");

    const baseColumns: { key: keyof ServicioRow; label: string }[] = [
        { key: "date_id", label: "Periodo" },
        { key: "period_start_date", label: "Fecha inicio" },
        { key: "year", label: "Año" },
        { key: "month", label: "Mes" },
        { key: "quincena", label: "Quincena" },
    ];

    const allColumns: { key: string; label: string }[] = [
        ...baseColumns,
        ...selectedServices.map((key) => ({ key, label: toServiceLabel(key) })),
    ];

    const handleSort = (key: string) => {
        setSortConfig((prev) => {
            if (!prev || prev.key !== key) {
                return { key, direction: "asc" };
            }
            if (prev.direction === "asc") {
                return { key, direction: "desc" };
            }
            return null; // tercera pulsación: sin orden
        });
    };

    const processedData = useMemo(() => {
        let rows = [...data];

        // Filtro rápido por texto
        if (search.trim()) {
            const q = search.toLowerCase();
            rows = rows.filter((row) => {
                // Filtra por columnas base y servicios seleccionados
                const valuesToCheck: (string | number | null)[] = [
                    row.date_id,
                    row.period_start_date,
                    row.year,
                    row.month,
                    row.quincena,
                    ...selectedServices.map((k) => row[k]),
                ];
                return valuesToCheck.some((v) =>
                    v != null && String(v).toLowerCase().includes(q)
                );
            });
        }

        // Ordenamiento
        if (sortConfig) {
            const { key, direction } = sortConfig;
            rows.sort((a, b) => {
                const av = a[key];
                const bv = b[key];

                if (av == null && bv == null) return 0;
                if (av == null) return 1;
                if (bv == null) return -1;

                const aNum = typeof av === "number" ? av : Number(av);
                const bNum = typeof bv === "number" ? bv : Number(bv);

                let comp: number;
                if (!Number.isNaN(aNum) && !Number.isNaN(bNum)) {
                    comp = aNum - bNum;
                } else {
                    comp = String(av).localeCompare(String(bv));
                }

                return direction === "asc" ? comp : -comp;
            });
        }

        return rows;
    }, [data, selectedServices, search, sortConfig]);

    const getSortIndicator = (key: string) => {
        if (!sortConfig || sortConfig.key !== key) return "";
        return sortConfig.direction === "asc" ? " ↑" : " ↓";
    };

    return (
        <Box>
            {/* Filtro rápido */}
            <Flex align="center" mb="2" gap="2">
                <Text size="2" color="gray">
                    Filtro rápido
                </Text>
                <TextField.Root
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por periodo, año o valor…"
                    style={{ width: 360 }}
                />
            </Flex>

            <Box
                style={{
                    overflowX: "auto",
                    overflowY: "auto",
                    maxHeight: 750,
                    position: "relative",
                    borderRadius: 8,
                    border: "1px solid var(--gray-4)",
                }}
            >
                <table
                    style={{
                        borderCollapse: "collapse",
                        width: "100%",
                        fontSize: "0.85rem",
                    }}
                >
                    <thead
                        style={{
                            position: "sticky",
                            top: 0,
                            zIndex: 2,
                            backgroundColor: "white",
                        }}
                    >
                        <tr>
                            {allColumns.map((col) => (
                                <th
                                    key={col.key}
                                    onClick={() => handleSort(col.key)}
                                    style={
                                        col.key === "date_id"
                                            ? {
                                                position: "sticky",
                                                left: 0,
                                                top: 0,
                                                padding: "6px 8px",
                                                textAlign: "left",
                                                borderBottom: "1px solid var(--gray-5)",
                                                backgroundColor: "#eee",
                                                whiteSpace: "nowrap",
                                                zIndex: 1, // Ensure the sticky cell is above other elements
                                                cursor: "pointer",
                                            }
                                            : {
                                                position: "sticky",
                                                top: 0,
                                                padding: "6px 8px",
                                                textAlign: "left",
                                                borderBottom: "1px solid var(--gray-5)",
                                                cursor: "pointer",
                                                backgroundColor: "#eee",
                                                whiteSpace: "nowrap",
                                            }
                                            
                                    }
                                >
                                    {col.label}
                                    <span style={{ opacity: 1 }}>
                                        {getSortIndicator(col.key)}
                                    </span>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {processedData.map((row) => (
                            <tr key={row.date_id}>
                                {allColumns.map((col) => (
                                    <td
                                        key={col.key}
                                        style={
                                            col.key === "date_id"
                                                ? {
                                                    position: "sticky",
                                                    left: 0,
                                                    padding: "6px 8px",
                                                    textAlign: "left",
                                                    borderBottom: "1px solid var(--gray-5)",
                                                    backgroundColor: "#eee",
                                                    whiteSpace: "nowrap",
                                                }
                                                : {
                                                    padding: "6px 8px",
                                                    borderBottom: "1px solid var(--gray-3)",
                                                    whiteSpace: "nowrap",
                                                }
                                        }
                                    >
                                        {row[col.key] ?? "-"}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Box>
        </Box>
    );
}


export default function BanorteDashboardPage() {
    const [servicios, setServicios] = useState<ServicioRow[]>([]);
    const [metrics, setMetrics] = useState<Metrics | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [availableServices, setAvailableServices] = useState<string[]>([]);
    const [selectedServices, setSelectedServices] = useState<string[]>([]);

    const [startDate, setStartDate] = useState<string>("");
    const [endDate, setEndDate] = useState<string>("");

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                setError(null);

                const [servRes, metRes] = await Promise.all([
                    // Aumentamos el límite para traer prácticamente todo el histórico
                    fetch("/api/banorte/servicios?limit=1000"),
                    fetch("/api/banorte/metrics"),
                ]);

                if (!servRes.ok) {
                    throw new Error("Error al obtener servicios");
                }
                if (!metRes.ok) {
                    throw new Error("Error al obtener métricas");
                }

                const serviciosJson: ServicioRow[] = await servRes.json();
                const metricsJson: Metrics = await metRes.json();

                setServicios(serviciosJson);
                console.log("Primer servicio:", serviciosJson[0]);
                setMetrics(metricsJson);

                const serviceKeys = deriveAvailableServices(serviciosJson);
                setAvailableServices(serviceKeys);

                // Selecciona algunos servicios por defecto (si existen)
                setSelectedServices(serviceKeys.slice(0, 3));

                // Rango de fechas por defecto: todo el rango disponible
                setStartDate(metricsJson.min_date);
                setEndDate(metricsJson.max_date);
            } catch (err: any) {
                console.error("[/banorte] error al cargar datos:", err);
                setError(err?.message ?? "Error inesperado al cargar datos");
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    const filteredData = useMemo(() => {
        if (!servicios.length) return [];
        return servicios.filter((row) => {
            if (startDate && row.period_start_date < startDate) return false;
            if (endDate && row.period_start_date > endDate) return false;
            return true;
        });
    }, [servicios, startDate, endDate]);

    const allSelected =
        availableServices.length > 0 &&
        selectedServices.length === availableServices.length;

    const toggleService = (key: string) => {
        setSelectedServices((prev) =>
            prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
        );
    };

    const toggleSelectAll = () => {
        if (allSelected) {
            setSelectedServices([]);
        } else {
            setSelectedServices(availableServices);
        }
    };

    const handleRemoveService = (key: string) => {
        setSelectedServices((prev) => prev.filter((k) => k !== key));
    };

    const applyPresetYears = (years: number) => {
        if (!metrics) return;
        const maxDate = metrics.max_date; // YYYY-MM-DD
        const maxYear = parseInt(maxDate.slice(0, 4), 10);
        const startYear = maxYear - years + 1;
        const newStartDate = `${startYear}-01-01`;
        setStartDate(newStartDate);
        setEndDate(maxDate);
    };

    const resetFullRange = () => {
        if (!metrics) return;
        setStartDate(metrics.min_date);
        setEndDate(metrics.max_date);
    };

    if (loading) {
        return (
            <Flex direction="column" align="center" justify="center" height="100%">
                <Spinner />
                <Text mt="2">Cargando datos…</Text>
            </Flex>
        );
    }

    return (
        <Flex direction="column" gap="4" pb="6" maxWidth={"1500px"}>
            <Heading size="7">Dashboard de Inflación por Servicios</Heading>
            <Text size="2" color="gray">
                Análisis histórico de servicios (Banorte / INEGI). Selecciona servicios,
                ajusta el periodo y visualiza la evolución de la inflación.
            </Text>

            {error && (
                <Callout.Root color="red">
                    <Callout.Text>{error}</Callout.Text>
                </Callout.Root>
            )}

            {/* Métricas principales */}
            <Flex gap="3" wrap="wrap">
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Card>
                        <Text size="2" color="gray">
                            Total de registros&nbsp;
                        </Text>
                        <Text size="3" weight="bold">
                            {metrics?.total_rows ?? "-"}
                        </Text>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                >
                    <Card>
                        <Text size="2" color="gray">
                            Rango de fechas&nbsp;
                        </Text>
                        <Text size="2">
                            {metrics?.min_date} → {metrics?.max_date}
                        </Text>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card>
                        <Text size="2" color="gray">
                            Años cubiertos&nbsp;
                        </Text>
                        <Text size="2">
                            {metrics?.min_year} → {metrics?.max_year}
                        </Text>
                    </Card>
                </motion.div>
            </Flex>

            {/* Filtros */}
            <Card
            >
                <Flex direction="column" gap="4">
                    {/* Filtro de fechas */}
                    <Flex gap="8" wrap="wrap">
                        <Box>
                            <Text size="2" weight="bold">
                                Rango de fechas&nbsp;
                            </Text>
                            <Text size="1" color="gray">
                                Filtra por fecha de inicio de periodo.
                            </Text>
                            <Flex gap="2" mt="2" align="center">
                                <Text size="2">De</Text>
                                <TextField.Root
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                />
                                <Text size="2">a</Text>
                                <TextField.Root
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                />
                            </Flex>
                        </Box>

                        {/* Atajos de periodo */}
                        <Box>
                            <Text size="2" weight="bold">
                                Atajos de periodo&nbsp;
                            </Text>
                            <Text size="1" color="gray">
                                Selecciona intervalos comunes rápidamente.
                            </Text>
                            <Flex gap="2" mt="2" wrap="wrap">
                                <Button
                                    size="1"
                                    variant="soft"
                                    onClick={() => applyPresetYears(1)}
                                >
                                    Último año
                                </Button>
                                <Button
                                    size="1"
                                    variant="soft"
                                    onClick={() => applyPresetYears(5)}
                                >
                                    Últimos 5 años
                                </Button>
                                <Button
                                    size="1"
                                    variant="soft"
                                    onClick={resetFullRange}
                                >
                                    Todo el histórico
                                </Button>
                            </Flex>
                        </Box>
                    </Flex>

                    {/* Selección de servicios con checkboxes */}
                    <Box>
                        <Text size="2" weight="bold">
                            Servicios&nbsp;
                        </Text>
                        <Text size="1" color="gray">
                            Marca los servicios que quieres ver en la tabla y el gráfico.
                        </Text>

                        {/* Checkbox seleccionar todo */}
                        <Box mt="2">
                            <label
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    cursor: "pointer",
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={allSelected}
                                    onChange={toggleSelectAll}
                                />
                                <Text size="2" weight="bold">
                                    Seleccionar todo
                                </Text>
                            </label>
                        </Box>

                        {/* Lista de checkboxes de servicios */}
                        <Flex mt="3" gap="2" wrap="wrap">
                            {availableServices.map((key) => {
                                const checked = selectedServices.includes(key);
                                return (
                                    <label
                                        key={key}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 6,
                                            padding: "4px 8px",
                                            borderRadius: 999,
                                            border: "1px solid var(--gray-6)",
                                            backgroundColor: checked
                                                ? "var(--gray-3)"
                                                : "transparent",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => toggleService(key)}
                                        />
                                        <Text size="1">{toServiceLabel(key)}</Text>
                                    </label>
                                );
                            })}
                        </Flex>

                        {/* Chips de servicios seleccionados */}
                        <Box mt="3">
                            <Text size="2" weight="bold">
                                Servicios seleccionados
                            </Text>
                            {selectedServices.length === 0 ? (
                                <Text size="1" color="gray">
                                    Ningún servicio seleccionado.
                                </Text>
                            ) : (
                                <Flex gap="2" wrap="wrap" mt="2">
                                    {selectedServices.map((key) => (
                                        <Badge
                                            key={key}
                                            variant="solid"
                                            radius="full"
                                            style={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                gap: 4,
                                                padding: "6px 8px",
                                            }}
                                        >
                                            {toServiceLabel(key)}
                                            <button
                                                onClick={() => handleRemoveService(key)}
                                                style={{
                                                    background: "transparent",
                                                    border: "none",
                                                    cursor: "pointer",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    padding: 0,
                                                    marginLeft: 4,
                                                }}
                                                aria-label={`Quitar ${toServiceLabel(key)}`}
                                            >
                                                <Cross2Icon width={12} height={12} />
                                            </button>
                                        </Badge>
                                    ))}
                                </Flex>
                            )}
                        </Box>
                    </Box>
                </Flex>
            </Card>

            {/* Layout: tabla a la izquierda, gráfico a la derecha */}
            <Flex gap="3" wrap="wrap" align="stretch">
                {/* Tabla (izquierda) */}
                <Box style={{ flex: 1, minWidth: "320px" }}>
                    <Card style={{ height: "100%" }}>
                        <Text size="3" weight="bold">
                            Tabla de servicios&nbsp;
                        </Text>
                        <Text size="1" color="gray">
                            {filteredData.length} registros en el rango seleccionado.
                        </Text>

                        <Box mt="3">
                            <EnhancedServicesTable
                                data={filteredData}
                                selectedServices={selectedServices}
                            />
                        </Box>
                    </Card>
                </Box>

                {/* Gráfico (derecha) */}
                <Box style={{ flex: 1, minWidth: "320px" }}>
                    <Card style={{ height: "100%", padding: "24px" }}>
                        <Text size="3" weight="bold">
                            Evolución de la inflación por servicio
                        </Text>
                        <Text size="1" color="gray">
                            Eje X: periodo (date_id). Eje Y: valor del índice de inflación por
                            servicio.
                        </Text>
                        <Box mt="3" style={{ width: "100%", height: 750 }}>
                            {filteredData.length === 0 ||
                                selectedServices.length === 0 ? (
                                <Flex align="center" justify="center" height="100%">
                                    <Text size="2" color="gray">
                                        No hay datos para el rango o servicios seleccionados.
                                        Ajusta los filtros.
                                    </Text>
                                </Flex>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={filteredData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis
                                            dataKey="date_id"
                                            tick={{ fontSize: 10 }}
                                            interval="preserveStartEnd"
                                        />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        {selectedServices.map((key, index) => (
                                            <Line
                                                key={key}
                                                type="monotone"
                                                dataKey={key}
                                                name={toServiceLabel(key)}
                                                dot={false}
                                                strokeWidth={2}
                                                stroke={
                                                    SERVICE_COLORS[
                                                    index % SERVICE_COLORS.length
                                                    ]
                                                }
                                            />
                                        ))}
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </Box>
                    </Card>
                </Box>
            </Flex>
        </Flex>
    );
}
