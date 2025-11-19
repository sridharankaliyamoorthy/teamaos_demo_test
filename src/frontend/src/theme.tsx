import { extendTheme } from "@chakra-ui/react"

const disabledStyles = {
  _disabled: {
    backgroundColor: "ui.dim",
    color: "white",
    opacity: 0.6,
  },
}

const theme = extendTheme({
  colors: {
    ui: {
      main: "#5BA599",       // CzechFabric green
      secondary: "#E3F2EF",  // Soft greenish accent
      success: "#4CAF50",    // Brighter green
      danger: "#E53935",     // Rich red
      light: "#F4FAF9",      // Background white-green
      dark: "#1F2A30",       // Slate gray-black
      darkSlate: "#25323C",  // Slightly lighter than dark
      dim: "#9BAFB0",        // Muted text
    },
  },
  components: {
    Button: {
      variants: {
        primary: {
          backgroundColor: "ui.main",
          color: "white",
          _hover: {
            backgroundColor: "#4C988C",
          },
          ...disabledStyles,
        },
        danger: {
          backgroundColor: "ui.danger",
          color: "white",
          _hover: {
            backgroundColor: "#D32F2F",
          },
        },
      },
    },
    Tabs: {
      variants: {
        enclosed: {
          tab: {
            _selected: {
              color: "ui.main",
              borderColor: "ui.main",
            },
          },
        },
      },
    },
  },
})

export default theme
