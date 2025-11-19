import {
    Box,
    Heading,
    Text,
    Container,
    useColorModeValue,
    SimpleGrid,
    Card,
    CardHeader,
    CardBody,
    Stat,
    StatLabel,
    StatNumber,
    StatHelpText,
    Flex,
    Spinner,
    Badge,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    HStack,
    VStack,
    Divider,
    Select,
    Button,
    Alert,
    AlertIcon
} from '@chakra-ui/react';
import {useState, useEffect} from 'react';
import {Line, Bar, Pie} from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
} from 'chart.js';
import {ApiLogsPublic, GetMyApiUsageStatsResponse, UserApiLogsService} from "../../client";


// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
);

const ApiLogsDashboard = () => {
    const [logs, setLogs] = useState<ApiLogsPublic[]>([]);
    const [stats, setStats] = useState<GetMyApiUsageStatsResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [timeRange, setTimeRange] = useState('24h');
    const [limit, setLimit] = useState(10);

    const cardBg = useColorModeValue('white', 'gray.700');
    const textColor = useColorModeValue('gray.800', 'white');
    const borderColor = useColorModeValue('gray.200', 'gray.600');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                // Fetch logs with pagination
                const logsResponse = await UserApiLogsService.getMyApiLogs({
                    skip: 0,
                    limit: limit
                });
                setLogs(logsResponse.items);

                // Fetch usage stats
                const statsResponse = await UserApiLogsService.getMyApiUsageStats();
                setStats(statsResponse);

            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [limit, timeRange]);

    // Process data for charts
    const statusCodeCounts = logs.reduce((acc, log) => {
        const status = log.status_code;
        acc[status] = (acc[status] || 0) + 1;
        return acc;
    }, {} as Record<number, number>);

    const toolUsage = logs.reduce((acc, log) => {
        const tool = log.tool_name || 'Other';
        acc[tool] = (acc[tool] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const latencyData = logs.map(log => log.latency_ms);

    // Chart data configurations
    const statusCodeChartData = {
        labels: Object.keys(statusCodeCounts).map(code => `${code}`),
        datasets: [
            {
                label: 'Requests by Status Code',
                data: Object.values(statusCodeCounts),
                backgroundColor: [
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                ],
                borderColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const toolUsageChartData = {
        labels: Object.keys(toolUsage),
        datasets: [
            {
                label: 'Tool Usage',
                data: Object.values(toolUsage),
                backgroundColor: [
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(255, 159, 64, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                ],
                borderColor: [
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const latencyChartData = {
        labels: logs.map((_, index) => `Request ${index + 1}`),
        datasets: [
            {
                label: 'Latency (ms)',
                data: latencyData,
                fill: false,
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
                borderColor: 'rgba(75, 192, 192, 1)',
                tension: 0.1,
            },
        ],
    };

    const getStatusColor = (status: number) => {
        if (status >= 200 && status < 300) return 'green';
        if (status >= 300 && status < 400) return 'blue';
        if (status >= 400 && status < 500) return 'orange';
        return 'red';
    };

    return (
        <Container maxW="container.xl" py={8}>
            <Heading as="h1" size="xl" mb={6} color={textColor}>
                API Usage Analytics
            </Heading>

            {error && (
                <Alert status="error" mb={6}>
                    <AlertIcon/>
                    {error}
                </Alert>
            )}

            <Flex mb={6} justifyContent="space-between" alignItems="center">
                <HStack spacing={4}>
                    <Select
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        width="150px"
                    >
                        <option value="24h">Last 24 hours</option>
                        <option value="7d">Last 7 days</option>
                        <option value="30d">Last 30 days</option>
                    </Select>

                    <Select
                        value={limit}
                        onChange={(e) => setLimit(Number(e.target.value))}
                        width="100px"
                    >
                        <option value={10}>10 logs</option>
                        <option value={25}>25 logs</option>
                        <option value={50}>50 logs</option>
                    </Select>
                </HStack>

                <Stat textAlign="right">
                    {/*<StatLabel>Total Requests</StatLabel>*/}
                    {/*<StatNumber>{stats?.total_calls || logs.length}</StatNumber>*/}
                    {/*{stats?.first_call && (*/}
                    {/*    <StatHelpText>*/}
                    {/*        Since {new Date(stats.first_call).toLocaleDateString()}*/}
                    {/*    </StatHelpText>*/}
                    {/*)}*/}
                </Stat>
            </Flex>

            {loading ? (
                <Flex justify="center" py={20}>
                    <Spinner size="xl"/>
                </Flex>
            ) : (
                <>
                    <SimpleGrid columns={{base: 1, md: 2, lg: 3}} spacing={6} mb={8}>
                        <Card bg={cardBg} borderWidth="1px" borderColor={borderColor}>
                            <CardHeader>
                                <Heading size="md">Status Code Distribution</Heading>
                            </CardHeader>
                            <CardBody>
                                <Pie data={statusCodeChartData}/>
                            </CardBody>
                        </Card>

                        <Card bg={cardBg} borderWidth="1px" borderColor={borderColor}>
                            <CardHeader>
                                <Heading size="md">Tool Usage</Heading>
                            </CardHeader>
                            <CardBody>
                                <Bar data={toolUsageChartData}/>
                            </CardBody>
                        </Card>

                        <Card bg={cardBg} borderWidth="1px" borderColor={borderColor}>
                            <CardHeader>
                                <Heading size="md">Request Latency</Heading>
                            </CardHeader>
                            <CardBody>
                                <Line data={latencyChartData}/>
                            </CardBody>
                        </Card>
                    </SimpleGrid>

                    <Card bg={cardBg} borderWidth="1px" borderColor={borderColor} mb={8}>
                        <CardHeader>
                            <Heading size="md">Recent API Requests</Heading>
                        </CardHeader>
                        <CardBody>
                            <Table variant="simple">
                                <Thead>
                                    <Tr>
                                        <Th>Time</Th>
                                        <Th>Path</Th>
                                        <Th>Status</Th>
                                        <Th>Tool</Th>
                                        <Th>Latency</Th>
                                        <Th>Client</Th>
                                    </Tr>
                                </Thead>
                                <Tbody>
                                    {logs.map((log) => (
                                        <Tr key={log.id}>
                                            <Td>{new Date(log.request_time).toLocaleString()}</Td>
                                            <Td>{log.path}</Td>
                                            <Td>
                                                <Badge colorScheme={getStatusColor(log.status_code)}>
                                                    {log.status_code}
                                                </Badge>
                                            </Td>
                                            <Td>{log.tool_name || '-'}</Td>
                                            <Td>{log.latency_ms} ms</Td>
                                            <Td>
                                                <VStack align="start" spacing={0}>
                                                    <Text fontSize="sm">{log.client_name || 'Unknown'}</Text>
                                                    <Text fontSize="xs" color="gray.500">{log.user_agent}</Text>
                                                </VStack>
                                            </Td>
                                        </Tr>
                                    ))}
                                </Tbody>
                            </Table>
                        </CardBody>
                    </Card>

                    <Card bg={cardBg} borderWidth="1px" borderColor={borderColor}>
                        <CardHeader>
                            <Heading size="md">API Usage Statistics</Heading>
                        </CardHeader>
                        <CardBody>
                            <SimpleGrid columns={{base: 1, md: 3}} spacing={6}>
                                <Stat>
                                    <StatLabel>Average Latency</StatLabel>
                                    {/*<StatNumber>*/}
                                    {/*    {logs.length > 0*/}
                                    {/*        ? (logs.reduce((sum, log) => sum + log.latency_ms, 0) / logs.length).toFixed(2)*/}
                                    {/*        : 0} ms*/}
                                    {/*</StatNumber>*/}
                                </Stat>

                                <Stat>
                                    <StatLabel>Success Rate</StatLabel>
                                    {/*<StatNumber>*/}
                                    {/*    {logs.length > 0*/}
                                    {/*        ? `${((logs.filter(log => log.status_code < 400).length / logs.length * 100).toFixed(1)}%`*/}
                                    {/*        : '0%'}*/}
                                    {/*</StatNumber>*/}
                                    <StatHelpText>Status codes 2xx/3xx</StatHelpText>
                                </Stat>

                                <Stat>
                                    <StatLabel>Most Used Tool</StatLabel>
                                    <StatNumber>
                                        {Object.keys(toolUsage).length > 0
                                            ? Object.entries(toolUsage).sort((a, b) => b[1] - a[1])[0][0]
                                            : 'N/A'}
                                    </StatNumber>
                                </Stat>
                            </SimpleGrid>
                        </CardBody>
                    </Card>
                </>
            )}
        </Container>
    );
};

export default ApiLogsDashboard;
