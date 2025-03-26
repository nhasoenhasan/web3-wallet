// /Users/nurhasan/Workspaces/web3-wallet-app/theme/spaces.ts

// Utility for spacing sizes
const spacing = {
    xs: 4,   // Extra small
    sm: 8,   // Small
    md: 16,  // Medium
    lg: 24,  // Large
    xl: 32,  // Extra large
    xxl: 40, // Extra extra large
};

// Function to get spacing value
export const getSpacing = (size: keyof typeof spacing): number => {
    return spacing[size];
};

// Export spacing object for direct use
export default spacing;