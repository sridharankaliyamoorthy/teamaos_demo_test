import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
  Spinner,
  Stack,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  useColorModeValue,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChangeEvent, useMemo, useState } from "react";
import { FaCloudUploadAlt, FaSearch } from "react-icons/fa";
import axios from "axios";

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? "/api";

interface DatasetInfo {
  name: string;
  normalized_path?: string;
  summary_path?: string | null;
  raw_files: string[];
}

interface SummaryResponse {
  datasets: string[];
  metrics: Record<string, Record<string, number>>;
  generated_at: string;
}

interface SearchResult {
  dataset: string;
  snippet: string;
  match_count: number;
  type: string;
  column?: string;
  row_index?: number;
}

interface SearchResponse {
  query: string;
  results: SearchResult[];
  count: number;
}

const fetchDatasets = async (): Promise<DatasetInfo[]> => {
  const { data } = await axios.get(`${API_BASE}/ingestion/datasets`);
  return data;
};

const fetchSummary = async (): Promise<SummaryResponse> => {
  const { data } = await axios.get(`${API_BASE}/analytics/summary`);
  return data;
};

const fetchSearch = async (query: string): Promise<SearchResponse> => {
  const { data } = await axios.get(`${API_BASE}/search`, { params: { q: query, limit: 10 } });
  return data;
};

export const OverviewPage = () => {
  const toast = useToast();
  const queryClient = useQueryClient();
  const [fileName, setFileName] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchTrigger, setSearchTrigger] = useState<string>("");

  const { data: datasets, isLoading: datasetsLoading } = useQuery({
    queryKey: ["datasets"],
    queryFn: fetchDatasets,
  });

  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ["summary"],
    queryFn: fetchSummary,
  });

  const { data: searchResults, isLoading: searchLoading } = useQuery({
    queryKey: ["search", searchTrigger],
    queryFn: () => fetchSearch(searchTrigger),
    enabled: searchTrigger.length > 2,
  });

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      return axios.post(`${API_BASE}/ingestion/ingest`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: () => {
      toast({
        title: "Dataset ingested",
        description: "A fresh summary is now available.",
        status: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["datasets"] });
      queryClient.invalidateQueries({ queryKey: ["summary"] });
      setFileName(null);
    },
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.detail ?? error.message
        : "Upload failed";
      toast({
        title: "Upload failed",
        description: message,
        status: "error",
      });
    },
  });

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    uploadMutation.mutate(file);
  };

  const metricCards = useMemo(() => {
    if (!summary?.metrics) return [];
    return Object.entries(summary.metrics).map(([metric, stats]) => ({
      metric,
      value: stats.mean?.toFixed(2) ?? "0",
      min: stats.min?.toFixed(2) ?? "0",
      max: stats.max?.toFixed(2) ?? "0",
    }));
  }, [summary]);

  const cardBg = useColorModeValue("white", "gray.800");
  const cardBorder = useColorModeValue("gray.100", "gray.700");

  return (
    <VStack align="stretch" spacing={8}>
      <Box>
        <Heading size="lg" mb={2}>
          EduScale Overview
        </Heading>
        <Text color="gray.500">Upload new datasets, inspect ingestion status, and review key indicators.</Text>
      </Box>

      <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
        <HStack spacing={4} align="center">
          <Button
            leftIcon={<Icon as={FaCloudUploadAlt} />}
            colorScheme="teal"
            isLoading={uploadMutation.isPending}
            loadingText="Uploading"
            as="label"
            cursor="pointer"
          >
            Upload Dataset
            <input type="file" accept=".csv,.xlsx,.md,.docx" hidden onChange={handleFileChange} />
          </Button>
          <Text color="gray.500">{fileName ?? "Accepted formats: .csv, .xlsx, .md, .docx"}</Text>
        </HStack>
      </Box>

      <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
        <Heading size="md" mb={4}>
          Full-Text Search
        </Heading>
        <VStack align="stretch" spacing={4}>
          <InputGroup>
            <InputLeftElement pointerEvents="none">
              <Icon as={FaSearch} color="gray.400" />
            </InputLeftElement>
            <Input
              placeholder="Search across all datasets (min 3 characters)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter" && searchQuery.length > 2) {
                  setSearchTrigger(searchQuery);
                }
              }}
            />
          </InputGroup>
          <Button
            colorScheme="blue"
            onClick={() => setSearchTrigger(searchQuery)}
            isDisabled={searchQuery.length < 3}
            isLoading={searchLoading}
          >
            Search
          </Button>
          {searchResults && searchResults.results.length > 0 && (
            <Stack spacing={2} mt={4}>
              <Text fontSize="sm" color="gray.500">
                Found {searchResults.count} result(s) for "{searchResults.query}"
              </Text>
              {searchResults.results.map((result, idx) => (
                <Box key={idx} borderWidth="1px" borderColor={cardBorder} borderRadius="md" p={3}>
                  <Text fontSize="sm" fontWeight="semibold" color="blue.600">
                    {result.dataset}
                    {result.column && ` • ${result.column}`}
                  </Text>
                  <Text fontSize="sm" mt={1} color="gray.600">
                    {result.snippet}
                  </Text>
                  <Text fontSize="xs" color="gray.400" mt={1}>
                    {result.match_count} match(es) • {result.type}
                  </Text>
                </Box>
              ))}
            </Stack>
          )}
          {searchResults && searchResults.results.length === 0 && searchTrigger && (
            <Text color="gray.500" mt={4}>
              No results found for "{searchTrigger}". Try different keywords.
            </Text>
          )}
        </VStack>
      </Box>

      <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
        <Heading size="md" mb={4}>
          Datasets
        </Heading>
        {datasetsLoading ? (
          <Spinner />
        ) : (
          <Stack spacing={4}>
            {(datasets?.length ?? 0) === 0 && (
              <Text color="gray.500">No uploaded datasets yet. Demo data will appear in analytics views.</Text>
            )}
            {datasets?.map((dataset) => (
              <Box key={dataset.name} borderWidth="1px" borderColor={cardBorder} borderRadius="md" p={4}>
                <Heading size="sm">{dataset.name}</Heading>
                <Text fontSize="sm" color="gray.500">
                  Normalized: {dataset.normalized_path ?? "n/a"}
                </Text>
                {dataset.summary_path && (
                  <Text fontSize="sm" color="gray.500">
                    Summary: {dataset.summary_path}
                  </Text>
                )}
                {dataset.raw_files.length > 0 && (
                  <Text fontSize="sm" color="gray.500">
                    Raw uploads: {dataset.raw_files.join(", ")}
                  </Text>
                )}
              </Box>
            ))}
          </Stack>
        )}
      </Box>

      <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
        <Flex align="center" justify="space-between" mb={4}>
          <Heading size="md">Key Metrics</Heading>
          {summaryLoading && <Spinner size="sm" />}
        </Flex>
        <Stack direction={{ base: "column", md: "row" }} spacing={4}>
          {metricCards.length === 0 ? (
            <Text color="gray.500">
              No numeric metrics available yet. Upload a dataset or explore demo analytics on the next tab.
            </Text>
          ) : (
            metricCards.map((item) => (
              <Stat key={item.metric} borderWidth="1px" borderColor={cardBorder} borderRadius="md" p={4}>
                <StatLabel textTransform="uppercase" fontSize="xs" color="gray.500">
                  {item.metric.replace(/_/g, " ")}
                </StatLabel>
                <StatNumber>{item.value}</StatNumber>
                <Divider my={2} />
                <Text fontSize="sm" color="gray.500">
                  Range: {item.min} → {item.max}
                </Text>
              </Stat>
            ))
          )}
        </Stack>
      </Box>
    </VStack>
  );
};

export default OverviewPage;

