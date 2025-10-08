import { Box, Container, Text, Link, useColorModeValue } from "@chakra-ui/react";

const Footer = ({ email = "tauheedbldeacet@gmail.com", message = "On the path to proof" }) => {
  const bg = useColorModeValue("gray.50", "gray.900");
  const color = useColorModeValue("gray.700", "gray.300");

  return (
    <Box as="footer" py={6} mt={8} bg={bg}>
      <Container maxW="container.xl" textAlign="center">
        <Text fontSize="sm" color={color}>
          <Link href={`mailto:${email}`} color="blue.500" _hover={{ textDecoration: "underline" }}>
            {email}
          </Link>
          {" — "}
          <Text as="span">{message}</Text>
        </Text>
      </Container>
    </Box>
  );
};

export default Footer;
