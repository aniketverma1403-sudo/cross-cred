
export const applicant = {
  name: "Aniket Verma",
  email: "aniket@example.com",
  countryOfOrigin: "India",
  currentCountry: "Canada",
  employmentStatus: "Employed",
  incomeCurrency: "CAD",
  profileCompletion: 75,
};

export const dashboardStats = [
  {
    title: "Profile Completion",
    value: "75%",
    description: "Complete the remaining profile details",
    type: "profile",
  },
  {
    title: "Documents Uploaded",
    value: "4",
    description: "Sample uploaded documents",
    type: "documents",
  },
  {
    title: "Verification Progress",
    value: "60%",
    description: "Some checks are still pending",
    type: "verification",
  },
  {
    title: "Financial Records",
    value: "3",
    description: "Sample international records",
    type: "records",
  },
];

export const financialAccounts = [
  {
    bank: "Sample Bank India",
    country: "India",
    currency: "INR",
    type: "Savings Account",
    status: "Verified",
  },
  {
    bank: "Sample Bank Canada",
    country: "Canada",
    currency: "CAD",
    type: "Checking Account",
    status: "In Review",
  },
  {
    bank: "Sample International Bank",
    country: "United Kingdom",
    currency: "GBP",
    type: "Savings Account",
    status: "Pending",
  },
];

export const documents = [
  {
    name: "Bank Statement - India",
    category: "Bank Statement",
    date: "Dec 02, 2026",
    status: "Verified",
    size: "1.2 MB",
  },
  {
    name: "Bank Statement - Canada",
    category: "Bank Statement",
    date: "Dec 04, 2026",
    status: "In Review",
    size: "2.1 MB",
  },
  {
    name: "Employment Letter",
    category: "Employment",
    date: "Dec 05, 2026",
    status: "Pending",
    size: "850 KB",
  },
  {
    name: "Identity Document",
    category: "Identity",
    date: "Dec 06, 2026",
    status: "Verified",
    size: "640 KB",
  },
];

export const verificationSteps = [
  {
    title: "Account Information",
    description: "Basic applicant information",
    status: "Completed",
  },
  {
    title: "Identity Verification",
    description: "Identity document review",
    status: "Completed",
  },
  {
    title: "Bank Statement Verification",
    description: "Review of financial statements",
    status: "In Review",
  },
  {
    title: "Income Verification",
    description: "Confirmation of income information",
    status: "Pending",
  },
  {
    title: "Final Assessment",
    description: "Financial assessment preparation",
    status: "Not Started",
  },
];

export const notifications = [
  {
    title: "Profile information",
    description: "Complete the remaining sections of your profile.",
    time: "Today",
    type: "Profile",
  },
  {
    title: "Document received",
    description: "Your sample bank statement has been added.",
    time: "Yesterday",
    type: "Documents",
  },
  {
    title: "Verification update",
    description: "One document is currently under review.",
    time: "2 days ago",
    type: "Verification",
  },
];
