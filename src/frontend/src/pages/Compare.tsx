import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  FormLabel,
  Heading,
  Input,
  SimpleGrid,
  Spinner,
  Stat,
  StatHelpText,
  StatLabel,
  StatNumber,
  Text,
  useColorModeValue,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useMemo, useState } from "react";

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? "/api";

interface SearchResult {
  dataset: string;
  name: string;
  region?: string;
  attributes: Record<string, number | string>;
}

interface CompareResponse {
  comparisons: Record<string, Record<string, number>>;
}

const fetchSearch = async (query: string): Promise<SearchResult[]> => {
  if (!query) return [];
  const { data } = await axios.get(`${API_BASE}/schools/search`, { params: { query } });
  return data.results;
};

const fetchComparison = async (names: string): Promise<CompareResponse> => {
  const { data } = await axios.get(`${API_BASE}/schools/compare`, { params: { names } });
  return data;
};

export const ComparePage = () => {
  const toast = useToast();
  const cardBg = useColorModeValue("white", "gray.800");
  const cardBorder = useColorModeValue("gray.100", "gray.700");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNames, setSelectedNames] = useState<string>("ZŠ Vltava,Gymnázium Karlín");
  const [submittedNames, setSubmittedNames] = useState(selectedNames);

  const { data: searchResults, isFetching: searchLoading } = useQuery({
    queryKey: ["school-search", searchQuery],
    queryFn: () => fetchSearch(searchQuery),
    enabled: searchQuery.length > 2,
  });

  const {
    data: comparisons,
    isFetching: comparisonLoading,
    error: comparisonError,
  } = useQuery({
    queryKey: ["school-compare", submittedNames],
    queryFn: () => fetchComparison(submittedNames),
    placeholderData: (previousData) => previousData,
  });

  const handleSubmit = () => {
    if (!selectedNames.trim()) {
      toast({
        title: "Enter at least one school name",
        status: "warning",
      });
      return;
    }
    setSubmittedNames(selectedNames);
  };

  const comparisonCards = useMemo(() => Object.entries(comparisons?.comparisons ?? {}), [comparisons]);

  return (
    <VStack align="stretch" spacing={8}>
      <Box>
        <Heading size="lg" mb={2}>
          School Comparison
        </Heading>
        <Text color="gray.500">
          Quickly benchmark indicators across regions. Start typing to discover available schools.
        </Text>
      </Box>

      <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
        <FormControl>
          <FormLabel>Search schools</FormLabel>
          <Input
            placeholder="Try 'Praha' or 'ZŠ'"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          <FormHelperText color="gray.500">Type at least 3 characters to surface suggestions.</FormHelperText>
        </FormControl>

        <FormControl mt={4}>
          <FormLabel>Compare these schools</FormLabel>
          <Input
            value={selectedNames}
            onChange={(event) => setSelectedNames(event.target.value)}
            placeholder="Separate names with commas"
          />
          <FormHelperText color="gray.500">
            Use suggestions above or rely on the built-in demo dataset for instant comparisons.
          </FormHelperText>
        </FormControl>

        <Button mt={4} colorScheme="teal" onClick={handleSubmit} isLoading={comparisonLoading}>
          Compare
        </Button>

        {searchLoading && <Spinner mt={4} />}
        {!searchLoading && searchResults && searchResults.length > 0 && (
          <Box mt={4}>
            <Text fontWeight="semibold">Suggestions:</Text>
            <Text color="gray.500">
              {searchResults.map((result) => result.name).slice(0, 5).join(", ")}
            </Text>
          </Box>
        )}
      </Box>

      <Box borderWidth="1px" borderColor={cardBorder} bg={cardBg} borderRadius="lg" p={6}>
        <Heading size="md" mb={4}>
          Results
        </Heading>
        {comparisonError && (
          <Text color="red.400">Unable to load comparison data: {(comparisonError as Error).message}</Text>
        )}
        {comparisonLoading && <Spinner />}
        {comparisonCards.length === 0 && !comparisonLoading && (
          <Text color="gray.500">No comparison data available yet. Try the provided demo names above.</Text>
        )}
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
          {comparisonCards.map(([schoolName, metrics]) => (
            <Stat key={schoolName} borderWidth="1px" borderColor={cardBorder} borderRadius="md" p={4}>
              <StatLabel fontWeight="semibold">{schoolName}</StatLabel>
              <StatNumber fontSize="lg">
                {Object.values(metrics).length > 0 ? Object.values(metrics)[0].toFixed?.(2) ?? "" : "-"}
              </StatNumber>
              <StatHelpText mt={2}>
                {Object.entries(metrics)
                  .map(([metric, value]) => `${metric.replace(/_/g, " ")}: ${value.toFixed?.(2) ?? value}`)
                  .join(" • ")}
              </StatHelpText>
            </Stat>
          ))}
        </SimpleGrid>
      </Box>
    </VStack>
  );
};

export default ComparePage;

