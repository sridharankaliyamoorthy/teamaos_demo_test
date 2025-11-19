import {
    Box,
    Button,
    Container,
    Flex,
    Heading,
    Select,
    Textarea,
    VStack,
    Stack,
    Text,
    Badge,
    Code,
    useToast,
    Tab,
    TabList,
    TabPanel,
    TabPanels,
    Tabs,
    Link,
    useBreakpointValue,
    FormControl,
    FormLabel,
    Input,
    NumberInput,
    NumberInputField,
    HStack,
    Card,
    CardHeader,
    CardBody,
    Divider,
    Icon,
    Tooltip, Alert, AlertIcon, AlertTitle
} from '@chakra-ui/react';
import {useState, useEffect} from 'react';
import {useTranslationHelper} from "../../../utils/translationHelper.ts";
import {UserPlaygroundService} from "../../../client";
import type {ExecuteToolRequest, ExecuteToolApiPlaygroundExecutePostResponse} from '../../../client';
import {FaInfoCircle, FaPlay, FaEraser, FaBook, FaKey} from 'react-icons/fa';
import DynamicAnnouncementBanner from "../DynamicAnnouncementBanner.tsx";

interface ToolDefinition {
    name: string;
    description: string;
    parameters: Record<string, {
        type: string;
        description: string;
        required: boolean;
        default?: any;
    }>;
}

interface ToolFormValues {
    [key: string]: string | number | boolean | null;
}
export const formatFieldName = (fieldName: string): string => {
    // Special cases mapping - handles abbreviations, technical terms, and special phrases
    const specialCases: Record<string, string> = {
        // General terms
        'id': 'ID',
        'gtfs': 'GTFS',
        'osm': 'OSM',
        'otp': 'OTP',
        'api': 'API',
        'url': 'URL',
        'uuid': 'UUID',
        'json': 'JSON',
        'lat': 'Latitude',
        'lon': 'Longitude',
        'lng': 'Longitude',

        // Specific field names from your tools
        'stop_id': 'Stop ID',
        'stop_name': 'Stop Name',
        'name_contains': 'Name Contains',
        'place_name': 'Place Name',
        'from_place': 'Origin',
        'to_place': 'Destination',
        'departure_time': 'Departure Time',
        'arrive_by': 'Arrival Deadline',
        'when': 'Departure Time',
        'coordinates': 'Coordinates',
        'distance_meters': 'Distance (meters)',
        'speech_response': 'Voice Response',
        'fallback': 'Used Fallback',
        'count': 'Count',
        'stops': 'Stops',
        'metadata': 'Metadata',
        'radius': 'Search Radius',
        'trip_plans': 'Route Options',
        'planned_time': 'Planned Time',
        'total_trips': 'Route Options Count',
        'departures': 'Departures List',
        'mode': 'Transport Mode',
        'is_active': 'Active Status',
        'created_at': 'Created At',
        'updated_at': 'Updated At',
        'default_value': 'Default Value',
        'name': 'Location Name'
    };

    // Check if we have a special case first
    if (specialCases[fieldName.toLowerCase()]) {
        return specialCases[fieldName.toLowerCase()];
    }

    // Handle coordinate-related fields
    if (fieldName.includes('latitude') || fieldName.includes('lat')) {
        return 'Latitude';
    }
    if (fieldName.includes('longitude') || fieldName.includes('lon') || fieldName.includes('lng')) {
        return 'Longitude';
    }

    // Handle common patterns
    const transformed = fieldName
        // Replace underscores with spaces
        .replace(/_/g, ' ')
        // Handle special prefixes/suffixes
        .replace(/(^|\s)([a-z])/g, (_, space, letter) => space + letter.toUpperCase())
        // Fix common transport terms
        .replace(/Gtfs/i, 'GTFS')
        .replace(/Osm/i, 'OSM')
        .replace(/Otp/i, 'OTP')
        // Clean up any remaining technical terms
        .replace(/ Id($|\s)/, ' ID$1')
        .replace(/ Url($|\s)/, ' URL$1')
        .replace(/ Api($|\s)/, ' API$1');

    return transformed;
};
const MCPPlayground = () => {
    const {getTranslation} = useTranslationHelper();
    const [tools, setTools] = useState<ToolDefinition[]>([]);
    const [selectedTool, setSelectedTool] = useState<string>('');
    const [formValues, setFormValues] = useState<ToolFormValues>({});
    const [outputText, setOutputText] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [isToolsLoading, setIsToolsLoading] = useState(true);
    const toast = useToast();
    const isMobile = useBreakpointValue({base: true, md: false});

    useEffect(() => {
        const fetchTools = async () => {
            try {
                const response = await UserPlaygroundService.listAvailableToolsApiPlaygroundToolsGet();
                if (Array.isArray(response)) {
                    setTools(response as ToolDefinition[]);
                    if (response.length > 0) {
                        setSelectedTool(response[0].name);
                        initializeFormValues(response[0].parameters);
                    }
                }
            } catch (error) {
                console.error('Failed to fetch tools:', error);
                toast({
                    title: getTranslation("playground.error.title") || "Error",
                    description: getTranslation("playground.error.tools_fetch") || "Failed to load available tools",
                    status: "error",
                    duration: 5000,
                    isClosable: true,
                });
            } finally {
                setIsToolsLoading(false);
            }
        };

        fetchTools();
    }, []);

    const initializeFormValues = (parameters: ToolDefinition['parameters']) => {
        const initialValues: ToolFormValues = {};
        Object.entries(parameters).forEach(([paramName, paramDef]) => {
            initialValues[paramName] = paramDef.default !== undefined ? paramDef.default : '';
        });
        setFormValues(initialValues);
    };

    const handleToolChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const toolName = e.target.value;
        setSelectedTool(toolName);
        const tool = tools.find(t => t.name === toolName);
        if (tool) {
            initializeFormValues(tool.parameters);
        }
        setOutputText('');
    };

    const handleInputChange = (paramName: string, value: string | number | boolean) => {
        setFormValues(prev => ({
            ...prev,
            [paramName]: value
        }));
    };

    const handleExecute = async () => {
        const tool = tools.find(t => t.name === selectedTool);
        if (!tool) return;

        // Validate required fields
        const missingRequired = Object.entries(tool.parameters)
            .filter(([paramName, paramDef]) => paramDef.required && !formValues[paramName])
            .map(([paramName]) => paramName);

        if (missingRequired.length > 0) {
            toast({
                title: getTranslation("playground.error.title") || "Error",
                description: `${getTranslation("playground.error.missing_fields") || "Please fill in these required fields:"} ${missingRequired.map(formatFieldName).join(', ')}`,
                status: "error",
                duration: 5000,
                isClosable: true,
            });
            return;
        }

        setIsLoading(true);

        try {
            const requestData: ExecuteToolRequest = {
                tool: selectedTool,
                args: formValues
            };

            const response = await UserPlaygroundService.executeToolApiPlaygroundExecutePost({
                requestBody: requestData
            });

            setOutputText(JSON.stringify(response, null, 2));
        } catch (error) {
            console.error('Error:', error);
            toast({
                title: getTranslation("playground.error.title") || "Error",
                description: getTranslation("playground.error.api_failure") || "Failed to execute tool. Please try again.",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
            setOutputText(getTranslation("playground.error.api_response") || "Error occurred while processing your request.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleClear = () => {
        const tool = tools.find(t => t.name === selectedTool);
        if (tool) {
            initializeFormValues(tool.parameters);
        }
        setOutputText('');
    };

    const renderParameterInput = (paramName: string, parameter: ToolDefinition['parameters'][string]) => {
        const displayName = formatFieldName(paramName);
        const value = formValues[paramName] ?? '';
        const isRequired = parameter.required;

        switch (parameter.type.toLowerCase()) {
            case 'number':
            case 'float':
                return (
                    <NumberInput
                        value={value as number}
                        onChange={(valueString) => handleInputChange(paramName, parseFloat(valueString) || 0)}
                    >
                        <NumberInputField placeholder={`Enter ${displayName.toLowerCase()}...`}/>
                    </NumberInput>
                );
            case 'integer':
            case 'int':
                return (
                    <NumberInput
                        value={value as number}
                        onChange={(valueString) => handleInputChange(paramName, parseInt(valueString) || 0)}
                    >
                        <NumberInputField placeholder={`Enter ${displayName.toLowerCase()}...`}/>
                    </NumberInput>
                );
            case 'boolean':
            case 'bool':
                return (
                    <Select
                        value={value as string}
                        onChange={(e) => handleInputChange(paramName, e.target.value === 'true')}
                        placeholder={`Select ${displayName.toLowerCase()}...`}
                    >
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                    </Select>
                );
            default:
                return (
                    <Input
                        type="text"
                        value={value as string}
                        onChange={(e) => handleInputChange(paramName, e.target.value)}
                        placeholder={`Enter ${displayName.toLowerCase()}...`}
                    />
                );
        }
    };

    const currentTool = tools.find(t => t.name === selectedTool);

    return (
        <Box>
            {/* Hero Section */}
            <Box
                bg="gray.800"
                textAlign="center"
                py={{base: 20, md: 28}} // Increased for fixed navbar
                px={{base: 4, md: 0}}
                position="relative"
                overflow="hidden"
                color="white"
            >
                <Container maxW="container.lg">
                    <Heading
                        as="h1"
                        fontSize={{base: "2xl", md: "4xl"}}
                        mb={4}
                    >
                        {getTranslation("playground.title") || "MCP Tools Playground"}
                    </Heading>
                    <Text fontSize={{base: "md", md: "xl"}}>
                        {getTranslation("playground.subtitle") || "Experiment with CzechFabric's API tools in a safe sandbox environment"}
                    </Text>
                </Container>
            </Box>

            {/* Main Playground Container */}
            <DynamicAnnouncementBanner
                announcements={[
                    {
                        id: "chatgpt-launch-v2",
                        translationKey: "announcement.chatgpt_launch",
                        link: "https://chat.openai.com/gpts"
                    },
                    {
                        id: "expanded-transport-v2",
                        translationKey: "announcement.new_regions",
                        link: "https://czechfabric.cz"
                    }
                ]}
                rotateInterval={10000}
                redisplayAfterDays={5}
            />
            <Container maxW="container.lg" py={{base: 6, md: 12}} px={{base: 4, md: 0}}>
                <Alert status="info" borderRadius="md">
                    <AlertIcon/>
                    <AlertTitle>
                        {getTranslation("playground.no_llm_only_tools") || "No LLM response, only Tools Response"}
                    </AlertTitle>
                </Alert>

                <Tabs variant={isMobile ? "line" : "enclosed-colored"} colorScheme="blue" mt={6}>
                    <TabList mb={6} overflowX="auto">
                        <Tab whiteSpace="nowrap">
                            <Icon as={FaPlay} mr={2}/>
                            {getTranslation("playground.tab.playground") || "Tool Playground"}
                        </Tab>
                        <Tab whiteSpace="nowrap">
                            <Icon as={FaBook} mr={2}/>
                            {getTranslation("playground.tab.documentation") || "Tool Documentation"}
                        </Tab>
                    </TabList>

                    <TabPanels>
                        {/* Playground Panel */}
                        <TabPanel px={{base: 0, md: 4}}>
                            {isToolsLoading ? (
                                <Text>Loading available tools...</Text>
                            ) : (
                                <VStack spacing={6} align="stretch">
                                    {/* Tool Selection */}
                                    <Card variant="outline">
                                        <CardHeader>
                                            <Heading size="md">Tool Selection</Heading>
                                        </CardHeader>
                                        <CardBody>
                                            <FormControl>
                                                <FormLabel>Choose a tool to test:</FormLabel>
                                                <Select
                                                    value={selectedTool}
                                                    onChange={handleToolChange}
                                                    bg="white"
                                                    size={isMobile ? "md" : "lg"}
                                                >
                                                    {tools.map(tool => (
                                                        <option key={tool.name} value={tool.name}>
                                                            {formatFieldName(tool.name)}
                                                        </option>
                                                    ))}
                                                </Select>
                                                {currentTool && (
                                                    <Text mt={2} color="gray.600" fontSize="sm">
                                                        {currentTool.description}
                                                    </Text>
                                                )}
                                            </FormControl>
                                        </CardBody>
                                    </Card>

                                    {/* Tool Parameters */}
                                    {currentTool && (
                                        <Card variant="outline">
                                            <CardHeader>
                                                <Heading size="md">Tool Parameters</Heading>
                                            </CardHeader>
                                            <CardBody>
                                                <VStack spacing={4} divider={<Divider/>}>
                                                    {Object.entries(currentTool.parameters).map(([paramName, parameter]) => (
                                                        <FormControl key={paramName} isRequired={parameter.required}>
                                                            <Flex align="center">
                                                                <FormLabel mb={1}>
                                                                    {formatFieldName(paramName)}
                                                                    {parameter.required && (
                                                                        <Text as="span" color="red.500" ml={1}>*</Text>
                                                                    )}
                                                                </FormLabel>
                                                                <Tooltip label={parameter.description} hasArrow>
                                <span>
                                  <Icon as={FaInfoCircle} color="blue.500" ml={1}/>
                                </span>
                                                                </Tooltip>
                                                            </Flex>
                                                            {renderParameterInput(paramName, parameter)}
                                                        </FormControl>
                                                    ))}
                                                </VStack>
                                            </CardBody>
                                        </Card>
                                    )}

                                    {/* Execute + Reset Buttons */}
                                    <Card variant="outline">
                                        <CardBody>
                                            <HStack spacing={4}>
                                                <Button
                                                    colorScheme="blue"
                                                    onClick={handleExecute}
                                                    isLoading={isLoading}
                                                    loadingText={getTranslation("playground.executing") || "Running..."}
                                                    size={isMobile ? "md" : "lg"}
                                                    flex={1}
                                                    leftIcon={<FaPlay/>}
                                                >
                                                    Execute Tool
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    onClick={handleClear}
                                                    size={isMobile ? "md" : "lg"}
                                                    flex={1}
                                                    leftIcon={<FaEraser/>}
                                                >
                                                    Reset Form
                                                </Button>
                                            </HStack>
                                        </CardBody>
                                    </Card>

                                    {/* Output Section */}
                                    <Card variant="outline">
                                        <CardHeader>
                                            <Heading size="md">Tool Output</Heading>
                                        </CardHeader>
                                        <CardBody>
                                            <Box
                                                bg="gray.50"
                                                p={4}
                                                borderRadius="md"
                                                border="1px solid"
                                                borderColor="gray.200"
                                                minH="200px"
                                                fontFamily="mono"
                                                whiteSpace="pre-wrap"
                                                fontSize={isMobile ? "sm" : "md"}
                                                overflowX="auto"
                                            >
                                                {outputText ? (
                                                    <Box>
                                                        <Badge colorScheme="blue" mb={2}>
                                                            {formatFieldName(selectedTool)} Results
                                                        </Badge>
                                                        {outputText}
                                                    </Box>
                                                ) : (
                                                    <Text color="gray.400" fontStyle="italic">
                                                        {getTranslation("playground.response_placeholder") || "Your tool output will appear here after execution..."}
                                                    </Text>
                                                )}
                                            </Box>
                                        </CardBody>
                                    </Card>
                                </VStack>
                            )}
                        </TabPanel>

                        {/* Documentation Panel */}
                        <TabPanel px={{base: 0, md: 4}}>
                            <VStack spacing={6} align="stretch">
                                <Card variant="outline">
                                    <CardHeader>
                                        <Heading size="lg">MCP Tools Documentation</Heading>
                                    </CardHeader>
                                    <CardBody>
                                        <Text>
                                            The Model Context Protocol (MCP) provides standardized access to Czech
                                            public services through a unified API layer. Below are the available tools
                                            you can test in the playground.
                                        </Text>
                                    </CardBody>
                                </Card>

                                {tools.map(tool => (
                                    <Card key={tool.name} variant="outline">
                                        <CardHeader>
                                            <Heading size="md">{formatFieldName(tool.name)}</Heading>
                                        </CardHeader>
                                        <CardBody>
                                            <Text mb={4}>{tool.description}</Text>

                                            <Heading size="sm" mb={3}>Parameters</Heading>
                                            <VStack align="stretch" spacing={4}>
                                                {Object.entries(tool.parameters).map(([paramName, parameter]) => (
                                                    <Box key={paramName} pb={4} borderBottom="1px solid"
                                                         borderColor="gray.100">
                                                        <Flex align="center">
                                                            <Text fontWeight="medium">
                                                                {formatFieldName(paramName)}
                                                            </Text>
                                                            {parameter.required ? (
                                                                <Badge colorScheme="red" ml={2}>Required</Badge>
                                                            ) : (
                                                                <Badge colorScheme="gray" ml={2}>Optional</Badge>
                                                            )}
                                                        </Flex>
                                                        <Text fontSize="sm" color="gray.600"
                                                              mt={1}>{parameter.description}</Text>
                                                        <Flex mt={2} fontSize="sm" gap={4}>
                                                            <Box>
                                                                <Text as="span" fontWeight="medium">Type: </Text>
                                                                <Badge>{formatFieldName(parameter.type)}</Badge>
                                                            </Box>
                                                            {parameter.default !== undefined && (
                                                                <Box>
                                                                    <Text as="span" fontWeight="medium">Default: </Text>
                                                                    <Badge>{parameter.default?.toString()}</Badge>
                                                                </Box>
                                                            )}
                                                        </Flex>
                                                    </Box>
                                                ))}
                                            </VStack>

                                            <Box mt={6}>
                                                <Heading size="sm" mb={2}>API Usage</Heading>
                                                <Text mb={2}>Endpoint:</Text>
                                                <Code p={2} display="block" borderRadius="md"
                                                      fontSize={isMobile ? "sm" : "md"}>
                                                    POST /api/playground/execute
                                                </Code>
                                                <Text mt={4} mb={2}>Request Format:</Text>
                                                <Code p={2} display="block" borderRadius="md"
                                                      fontSize={isMobile ? "sm" : "md"} whiteSpace="pre-wrap">
                                                    {`{
  "tool": "${tool.name}",
  "args": {
    ${Object.entries(tool.parameters)
                                                        .map(([paramName, paramDef]) => `"${paramName}": ${paramDef.required ? "required" : "optional"}`)
                                                        .join(",\n    ")}
  }
}`}
                                                </Code>
                                            </Box>
                                        </CardBody>
                                    </Card>
                                ))}

                                <Card variant="outline">
                                    <CardHeader>
                                        <Heading size="md">
                                            <Icon as={FaKey} mr={2}/>
                                            Authentication
                                        </Heading>
                                    </CardHeader>
                                    <CardBody>
                                        <Text>
                                            To use these tools in your application, you'll need an API key.
                                            <Link href="/auth/signup" color="blue.500" ml={2} fontWeight="medium">
                                                Sign up
                                            </Link>{" "}
                                            to get started with the CzechFabric API.
                                        </Text>
                                    </CardBody>
                                </Card>
                            </VStack>
                        </TabPanel>
                    </TabPanels>
                </Tabs>
            </Container>
        </Box>
    );
}
export default MCPPlayground;