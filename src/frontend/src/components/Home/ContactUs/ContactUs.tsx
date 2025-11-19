import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Input,
    Textarea,
    VStack,
    Heading,
    Text,
    SimpleGrid,
    Container,
    useToast,
    FormErrorMessage, List, ListItem
} from '@chakra-ui/react';
import Footer from "../Footer";
import Navbar from "../Navbar";
import {useState} from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const toast = useToast();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({...prev, [name]: ''}));
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.subject.trim()) {
            newErrors.subject = 'Subject is required';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.length < 10) {
            newErrors.message = 'Message should be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        try {
            // Replace with your actual Formspree form ID
            const response = await fetch('https://formspree.io/f/mwpqqrjw', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                    // Hidden honeypot field for spam prevention
                    _gotcha: ''
                }),
            });

            if (response.ok) {
                toast({
                    title: 'Message sent!',
                    description: 'We will get back to you soon.',
                    status: 'success',
                    duration: 5000,
                    isClosable: true,
                });
                setFormData({
                    name: '',
                    email: '',
                    subject: '',
                    message: ''
                });
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            toast({
                title: 'Error',
                description: 'There was a problem sending your message. Please try again later.',
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (


        <Box>
            <VStack spacing={6} align="stretch">
                <Box py={20} bg="gray.50">
                    <Container maxW="container.lg">
                        <SimpleGrid columns={{base: 1, md: 2}} spacing={12}>
                            <Box>
                                <Heading as="h1" size="2xl" mb={6}>
                                    Get in touch
                                </Heading>
                                <Text fontSize="lg" mb={8}>
                                    Have questions about CzechFabric or want to learn more about our API?
                                    Fill out the form and our team will get back to you as soon as possible.
                                </Text>

                                <VStack spacing={4} align="start">
                                    <Box>
                                        <Text fontWeight="bold">Email</Text>
                                        <Text>support@czechfabric.cz</Text>
                                    </Box>
                                    <Box>
                                        <Text fontWeight="bold">Phone</Text>
                                        <Text>+420 773 239 253</Text>
                                    </Box>
                                    <Box>
                                        <Text fontWeight="bold">Address</Text>
                                        <Text>Prague, Czech Republic</Text>
                                    </Box>
                                </VStack>
                            </Box>

                            <Box
                                as="form"
                                onSubmit={handleSubmit}
                                bg="white"
                                p={8}
                                borderRadius="lg"
                                boxShadow="md"
                            >
                                <VStack spacing={6}>
                                    <FormControl isInvalid={!!errors.name}>
                                        <FormLabel>Name</FormLabel>
                                        <Input
                                            type="text"
                                            name="name"
                                            placeholder="Your name"
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                        <FormErrorMessage>{errors.name}</FormErrorMessage>
                                    </FormControl>

                                    <FormControl isInvalid={!!errors.email}>
                                        <FormLabel>Email</FormLabel>
                                        <Input
                                            type="email"
                                            name="email"
                                            placeholder="your@email.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                        <FormErrorMessage>{errors.email}</FormErrorMessage>
                                    </FormControl>

                                    <FormControl isInvalid={!!errors.subject}>
                                        <FormLabel>Subject</FormLabel>
                                        <Input
                                            type="text"
                                            name="subject"
                                            placeholder="How can we help?"
                                            value={formData.subject}
                                            onChange={handleChange}
                                        />
                                        <FormErrorMessage>{errors.subject}</FormErrorMessage>
                                    </FormControl>

                                    <FormControl isInvalid={!!errors.message}>
                                        <FormLabel>Message</FormLabel>
                                        <Textarea
                                            name="message"
                                            placeholder="Your message"
                                            rows={5}
                                            value={formData.message}
                                            onChange={handleChange}
                                        />
                                        <FormErrorMessage>{errors.message}</FormErrorMessage>
                                    </FormControl>

                                    {/* Honeypot field for spam prevention */}
                                    <Box display="none">
                                        <FormLabel>Leave this empty</FormLabel>
                                        <Input type="text" name="_gotcha"/>
                                    </Box>

                                    <Button
                                        type="submit"
                                        colorScheme="blue"
                                        size="lg"
                                        w="full"
                                        isLoading={isSubmitting}
                                        loadingText="Sending..."
                                    >
                                        Send Message
                                    </Button>
                                </VStack>
                            </Box>
                        </SimpleGrid>
                    </Container>
                </Box>
            </VStack>


        </Box>
    );
};

export default Contact;