import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Input,
  List,
  ListIcon,
  ListItem,
  Select,
  Spinner,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useMemo, useState } from "react";
import { FaCheckCircle, FaDownload } from "react-icons/fa";
import Chart from "../components/Chart";

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? "/api";

interface SummaryResponse {
  datasets: string[];
  metrics: Record<string, Record<string, number>>;
  generated_at: string;
}

interface TrendResponse {
  metric: string;
  results: { region: string; mean: number; median: number; count: number }[];
  generated_at: string;
  sample?: boolean;
}

interface ThemesResponse {
  themes: { dataset: string; themes: string[]; sample?: boolean }[];
}

interface RegionsResponse {
  regions: string[];
  count: number;
}

interface CostBenefitResponse {
  intervention: string;
  metric: string;
  participants: number;
  average_improvement: number;
  cost_per_participant: number;
  total_cost: number;
  roi_percentage: number;
  total_value_generated: number;
  sample?: boolean;
}

const fetchSummary = async (): Promise<SummaryResponse> => {
  const { data } = await axios.get(`${API_BASE}/analytics/summary`);
  return data;
};

const fetchTrends = async (metric: string): Promise<TrendResponse> => {
  const { data } = await axios.get(`${API_BASE}/analytics/trends`, { params: { metric } });
  return data;
};

const fetchThemes = async (): Promise<ThemesResponse> => {
  const { data } = await axios.get(`${API_BASE}/analytics/themes`);
  return data;
};

const fetchRegions = async (): Promise<RegionsResponse> => {
  const { data } = await axios.get(`${API_BASE}/analytics/regions`);
  return data;
};

const fetchCostBenefit = async (intervention: string, metric: string, cost?: number): Promise<CostBenefitResponse> => {
  const params: Record<string, string | number> = { intervention, metric };
  if (cost) params.cost = cost;
  const { data } = await axios.get(`${API_BASE}/analytics/cost-benefit`, { params });
  return data;
};

export const AnalyticsPage = () => {
  const [selectedMetric, setSelectedMetric] = useState<string>("teacher_satisfaction");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [timePeriod, setTimePeriod] = useState<string>("all");
  const [costBenefitIntervention, setCostBenefitIntervention] = useState<string>("teacher_training");
  const [costBenefitMetric, setCostBenefitMetric] = useState<string>("teacher_satisfaction");
  const [costBenefitCost, setCostBenefitCost] = useState<string>("");

  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ["summary"],
    queryFn: fetchSummary,
  });

  const { data: trends, isLoading: trendLoading } = useQuery({
    queryKey: ["trend", selectedMetric],
    queryFn: () => fetchTrends(selectedMetric),
  });

  const { data: themes, isLoading: themesLoading } = useQuery({
    queryKey: ["themes"],
    queryFn: fetchThemes,
  });

  const { data: regions } = useQuery({
    queryKey: ["regions"],
    queryFn: fetchRegions,
  });

  const { data: costBenefit, refetch: refetchCostBenefit } = useQuery({
    queryKey: ["cost-benefit", costBenefitIntervention, costBenefitMetric, costBenefitCost],
    queryFn: () => fetchCostBenefit(costBenefitIntervention, costBenefitMetric, costBenefitCost ? parseFloat(costBenefitCost) : undefined),
    enabled: false, // Manual trigger
  });

  const availableMetrics = useMemo(() => Object.keys(summary?.metrics ?? {}), [summary]);

  // Calculate network average for benchmarking
  const networkAverage = useMemo(() => {
    if (!trends?.results || trends.results.length === 0) return null;
    const values = trends.results.map((r) => r.mean);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    return avg;
  }, [trends]);

  // Export functions
  const exportToJSON = () => {
    const data = {
      summary,
      trends,
      themes,
      costBenefit,
      generated_at: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `eduscale-analytics-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToCSV = () => {
    if (!trends?.results) return;
    const headers = ["Region", "Metric", "Mean", "Median", "Count"];
    const rows = trends.results.map((r) => [
      r.region,
      trends.metric,
      r.mean,
      r.median,
      r.count,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `eduscale-trends-${trends.metric}-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const summaryChartData = useMemo(() => {
    if (!summary?.metrics) return null;
    return {
      labels: Object.keys(summary.metrics).map((metric) => metric.replace(/_/g, " ")),
      datasets: [
        {
          label: "Mean",
          data: Object.values(summary.metrics).map((stats) => stats.mean ?? 0),
          backgroundColor: "#2b6cb0",
        },
      ],
    };
  }, [summary]);

  const trendChartData = useMemo(() => {
    if (!trends) return null;
    return {
      labels: trends.results.map((entry) => entry.region),
      datasets: [
        {
          label: `${trends.metric.replace(/_/g, " ")} (mean)`,
          data: trends.results.map((entry) => entry.mean),
          borderColor: "#38a169",
          backgroundColor: "rgba(56,161,105,0.2)",
          tension: 0.3,
        },
      ],
    };
  }, [trends]);

  const cardBg = useColorModeValue("white", "gray.800");
  const cardBorder = useColorModeValue("gray.100", "gray.700");

  return (
    <VStack align="stretch" spacing={8}>
      <Box>
        <Flex justify="space-between" align="center" mb={2}>
          <Box>
            <Heading size="lg" mb={2}>
              Analytics & Insights
            </Heading>
            <Text color="gray.500">
              Real-time indicators across Czech regions, plus the qualitative signals that explain the "why".
            </Text>
          </Box>
          <HStack spacing={2}>
            <Button
              leftIcon={<FaDownload />}
              size="sm"
              variant="outline"
              onClick={exportToJSON}
              isDisabled={!summary && !trends}
            >
              Export JSON
            </Button>
            <Button
              leftIcon={<FaDownload />}
              size="sm"
              variant="outline"
              onClick={exportToCSV}
              isDisabled={!trends}
            >
              Export CSV
            </Button>
          </HStack>
        </Flex>
      </Box>

      <Grid gap={6} templateColumns={{ base: "1fr", xl: "2fr 1fr" }}>
        <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
          <Flex align="center" justify="space-between" mb={4}>
            <Heading size="md">Mean values per metric</Heading>
            {summaryLoading && <Spinner size="sm" />}
          </Flex>
          {summaryChartData ? (
            <Chart type="bar" data={summaryChartData} />
          ) : (
            <Text color="gray.500">No numeric metrics available yet. Demo data will be displayed automatically.</Text>
          )}
        </Box>

            <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
              <Heading size="md" mb={4}>
                Metric trends by region
              </Heading>
              <HStack mb={4} spacing={3}>
                <Select
                  value={selectedMetric}
                  onChange={(event) => setSelectedMetric(event.target.value)}
                  maxW="200px"
                >
                  {[selectedMetric, ...availableMetrics.filter((metric) => metric !== selectedMetric)].map((metric) => (
                    <option key={metric} value={metric}>
                      {metric.replace(/_/g, " ")}
                    </option>
                  ))}
                </Select>
                <Select
                  value={timePeriod}
                  onChange={(event) => setTimePeriod(event.target.value)}
                  maxW="150px"
                >
                  <option value="all">All Time</option>
                  <option value="yearly">Yearly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="monthly">Monthly</option>
                </Select>
              </HStack>
              {networkAverage !== null && (
                <Box mb={4} p={3} bg="blue.50" borderRadius="md" borderWidth="1px" borderColor="blue.200">
                  <Text fontSize="sm" fontWeight="semibold" color="blue.700">
                    Network Average: {networkAverage.toFixed(2)}
                  </Text>
                  <Text fontSize="xs" color="blue.600" mt={1}>
                    Benchmark for comparing individual regions
                  </Text>
                </Box>
              )}
              {trendChartData && !trendLoading ? (
                <Chart type="line" data={trendChartData} />
              ) : (
                <Spinner />
              )}
              {trends?.sample && (
                <Text mt={2} fontSize="xs" color="gray.400">
                  Demo view: synthetic data illustrates trend presentation when no uploads are available.
                </Text>
              )}
            </Box>
      </Grid>

      <Grid gap={6} templateColumns={{ base: "1fr", lg: "1fr 1fr" }}>
        <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
          <Flex align="center" justify="space-between" mb={4}>
            <Heading size="md">Multi-Level Filtering</Heading>
          </Flex>
          <VStack align="stretch" spacing={4}>
            <Box>
              <Text mb={2} fontSize="sm" fontWeight="semibold">
                Filter by Region
              </Text>
              <Select value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)}>
                <option value="all">All Regions (National View)</option>
                {regions?.regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </Select>
            </Box>
            <Text fontSize="xs" color="gray.500">
              {selectedRegion === "all"
                ? "Showing aggregated data across all regions (National View)"
                : `Filtered view for ${selectedRegion} (Regional View). Use Compare page to drill down to school level.`}
            </Text>
            {selectedRegion !== "all" && (
              <Box mt={2} p={2} bg="gray.50" borderRadius="md">
                <Text fontSize="xs" fontWeight="semibold" mb={1}>
                  Filtering Hierarchy:
                </Text>
                <Text fontSize="xs" color="gray.600">
                  National → <Text as="span" fontWeight="bold" color="blue.600">{selectedRegion}</Text> → Schools
                </Text>
              </Box>
            )}
          </VStack>
        </Box>

        <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
          <Heading size="md" mb={4}>
            Cost-Benefit Analysis
          </Heading>
          <VStack align="stretch" spacing={3}>
            <Box>
              <Text mb={1} fontSize="sm" fontWeight="semibold">
                Intervention
              </Text>
              <Select value={costBenefitIntervention} onChange={(e) => setCostBenefitIntervention(e.target.value)}>
                <option value="teacher_training">Teacher Training</option>
                <option value="mentoring">Mentoring</option>
                <option value="workshop">Workshop</option>
                <option value="coaching">Coaching</option>
              </Select>
            </Box>
            <Box>
              <Text mb={1} fontSize="sm" fontWeight="semibold">
                Outcome Metric
              </Text>
              <Select value={costBenefitMetric} onChange={(e) => setCostBenefitMetric(e.target.value)}>
                {availableMetrics.map((metric) => (
                  <option key={metric} value={metric}>
                    {metric.replace(/_/g, " ")}
                  </option>
                ))}
              </Select>
            </Box>
            <Box>
              <Text mb={1} fontSize="sm" fontWeight="semibold">
                Cost per Participant (CZK, optional)
              </Text>
              <Input
                type="number"
                value={costBenefitCost}
                onChange={(e) => setCostBenefitCost(e.target.value)}
                placeholder="Auto-calculated if empty"
              />
            </Box>
            <Button colorScheme="blue" onClick={() => refetchCostBenefit()}>
              Calculate ROI
            </Button>
            {costBenefit && (
              <Box mt={4} p={4} bg="blue.50" borderRadius="md">
                <TableContainer>
                  <Table size="sm">
                    <Tbody>
                      <Tr>
                        <Th>Participants</Th>
                        <Td>{costBenefit.participants}</Td>
                      </Tr>
                      <Tr>
                        <Th>Avg Improvement</Th>
                        <Td>{costBenefit.average_improvement} points</Td>
                      </Tr>
                      <Tr>
                        <Th>Total Cost</Th>
                        <Td>{costBenefit.total_cost.toLocaleString()} CZK</Td>
                      </Tr>
                      <Tr>
                        <Th>ROI</Th>
                        <Td fontWeight="bold" color={costBenefit.roi_percentage > 0 ? "green.600" : "red.600"}>
                          {costBenefit.roi_percentage.toFixed(1)}%
                        </Td>
                      </Tr>
                      <Tr>
                        <Th>Value Generated</Th>
                        <Td>{costBenefit.total_value_generated.toLocaleString()} CZK</Td>
                      </Tr>
                    </Tbody>
                  </Table>
                </TableContainer>
                {costBenefit.sample && (
                  <Text mt={2} fontSize="xs" color="gray.400">
                    Demo data - upload real intervention data for accurate analysis
                  </Text>
                )}
              </Box>
            )}
          </VStack>
        </Box>
      </Grid>

      <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
        <Flex align="center" justify="space-between" mb={4}>
          <Heading size="md">Qualitative themes</Heading>
          {themesLoading && <Spinner size="sm" />}
        </Flex>
        {themes?.themes?.length ? (
          <List spacing={3}>
            {themes.themes.map((entry) => (
              <ListItem key={entry.dataset}>
                <ListIcon as={FaCheckCircle} color="teal.400" />
                <Text as="span" fontWeight="semibold">
                  {entry.dataset}:
                </Text>{" "}
                {entry.themes.join(" • ")}
              </ListItem>
            ))}
          </List>
        ) : (
          <Text color="gray.500">Themes appear here once qualitative sources are ingested.</Text>
        )}
      </Box>
    </VStack>
  );
};

export default AnalyticsPage;

