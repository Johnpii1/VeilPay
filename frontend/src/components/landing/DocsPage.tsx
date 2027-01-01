import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  FileText,
  Menu,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import logo from '../../assets/pactora-logo.png'

type DocSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  steps?: string[]
}

type DocPage = {
  id: string
  title: string
  description: string
  group: string
  tab: string
  sections: DocSection[]
  endpoint?: string
  example?: string
  response?: string
}

const tabs = [
  'Documentation',
  'API Reference',
  'Components',
  'Libraries',
]

const docs: DocPage[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    description:
      'Welcome to Pactora, a confidential treasury platform designed for controlled AI-powered spending.',
    group: 'Getting Started',
    tab: 'Documentation',
    sections: [
      {
        heading: 'What is Pactora?',
        paragraphs: [
          'Pactora is designed to give organizations control over how AI agents interact with treasury funds. It brings treasury management, spending policies and agent permissions into a unified platform.',
          'Instead of giving an autonomous agent unrestricted access to funds, Pactora introduces a policy-controlled spending layer between the agent and the treasury.',
        ],
      },
      {
        heading: 'The problem',
        paragraphs: [
          'AI agents are increasingly capable of performing tasks that require financial resources. However, allowing an agent to spend without clear boundaries creates risks for organizations.',
        ],
        bullets: [
          'Uncontrolled or excessive spending.',
          'Limited visibility into agent transactions.',
          'Exposure of sensitive financial information.',
          'Lack of consistent approval requirements.',
        ],
      },
      {
        heading: 'The Pactora approach',
        paragraphs: [
          'Pactora is designed to evaluate spending requests against predefined policies before funds are released. Each agent operates within permissions established by the treasury owner.',
          'The intended architecture separates spending requests, policy evaluation and transaction execution so that financial activity can be governed and reviewed.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'A typical Pactora workflow follows these stages:',
        ],
        steps: [
          'Create a treasury workspace.',
          'Allocate funds and define spending policies.',
          'Register an AI agent with limited permissions.',
          'Submit a spending request.',
          'Evaluate the request against the assigned policy.',
          'Approve, reject or request additional authorization.',
          'Record the outcome in the activity history.',
        ],
      },
      {
        heading: 'Core capabilities',
        paragraphs: [
          'Pactora is organized around four primary capabilities: treasury management, AI agent permissions, programmable spending policies and confidential financial operations.',
        ],
      },
    ],
    example: `AI Agent
    |
    v
Spending Request
    |
    v
Policy Engine
    |
    +---- Approved
    |
    +---- Rejected
    |
    +---- Review Required
    |
    v
Treasury Activity`,
  },

  {
    id: 'quickstart',
    title: 'Quickstart',
    description:
      'Follow the intended setup workflow for a Pactora treasury.',
    group: 'Getting Started',
    tab: 'Documentation',
    sections: [
      {
        heading: 'Before you begin',
        paragraphs: [
          'A Pactora workspace is intended to represent an organization or team managing treasury funds. The following guide describes the planned onboarding workflow.',
          'These steps describe the target experience and may not yet be available in the current frontend.',
        ],
      },
      {
        heading: '1. Create a treasury',
        paragraphs: [
          'Start by creating a treasury workspace. The treasury acts as the central container for funds, policies and registered agents.',
          'Choose a recognizable name so that your team can identify the treasury when reviewing activity.',
        ],
      },
      {
        heading: '2. Configure a spending policy',
        paragraphs: [
          'Create a policy that defines how much an agent is permitted to spend and whether a request requires approval.',
        ],
        bullets: [
          'Maximum amount per request.',
          'Spending budget.',
          'Approval requirements.',
          'Permitted agent operations.',
        ],
      },
      {
        heading: '3. Register an agent',
        paragraphs: [
          'Register the AI agent that will submit spending requests. Assign the appropriate treasury and spending policy to the agent.',
          'An agent should receive only the permissions required for its intended task.',
        ],
      },
      {
        heading: '4. Submit a spending request',
        paragraphs: [
          'The agent submits a request containing the amount, purpose and relevant treasury information. The policy engine evaluates the request before execution.',
        ],
      },
      {
        heading: '5. Review activity',
        paragraphs: [
          'Review the resulting decision and transaction status in the activity history. A rejected request should not release treasury funds.',
        ],
      },
    ],
    example: `Create Treasury
       |
       v
Configure Policy
       |
       v
Register Agent
       |
       v
Submit Request
       |
       v
Review Decision`,
  },

  {
    id: 'treasury',
    title: 'Treasury',
    description:
      'Understand how Pactora organizes funds and governs treasury operations.',
    group: 'Core Concepts',
    tab: 'Documentation',
    sections: [
      {
        heading: 'Treasury overview',
        paragraphs: [
          'A treasury is the central financial workspace in Pactora. It provides a common context for managing funds, registered agents and spending policies.',
          'A treasury owner is responsible for defining the rules under which agents may request access to funds.',
        ],
      },
      {
        heading: 'Treasury structure',
        paragraphs: [
          'The proposed treasury model includes an identifier, a name, a balance, an operational status and associated spending policies.',
        ],
        bullets: [
          'Treasury ID: identifies the workspace.',
          'Name: provides a human-readable label.',
          'Balance: represents available funds.',
          'Policies: define spending restrictions.',
          'Agents: identify authorized requesters.',
        ],
      },
      {
        heading: 'Fund allocation',
        paragraphs: [
          'Funds can be allocated to specific agents or spending categories. Allocation establishes a budget that limits how much an agent may request.',
          'A budget allocation is distinct from a completed transaction. The policy engine must evaluate available funds and applicable limits before authorizing spending.',
        ],
      },
      {
        heading: 'Treasury lifecycle',
        paragraphs: [
          'A treasury may be created, configured, activated and monitored. Its operational status determines whether new spending requests can be processed.',
        ],
      },
    ],
    example: `{
  "id": "treasury_001",
  "name": "Operations Treasury",
  "status": "active",
  "currency": "USDC",
  "agentCount": 3
}`,
  },

  {
    id: 'agents',
    title: 'AI Agents',
    description:
      'Learn how AI agents interact with a controlled treasury environment.',
    group: 'Core Concepts',
    tab: 'Documentation',
    sections: [
      {
        heading: 'What is an AI agent?',
        paragraphs: [
          'An AI agent is an automated system that performs tasks on behalf of an organization. Some tasks may require payments, service subscriptions or other financial resources.',
          'Within Pactora, an agent is intended to request spending rather than receive unrestricted access to treasury funds.',
        ],
      },
      {
        heading: 'Agent registration',
        paragraphs: [
          'An agent must be associated with a treasury before it can submit spending requests. Registration establishes its identity and the permissions under which it operates.',
        ],
        bullets: [
          'Agent identifier.',
          'Agent name and purpose.',
          'Assigned treasury.',
          'Assigned spending policy.',
          'Operational status.',
        ],
      },
      {
        heading: 'Agent permissions',
        paragraphs: [
          'Permissions define which operations an agent may perform. A spending policy can further restrict the amount and purpose of a request.',
          'An agent should not be able to modify its own spending limits or bypass an approval requirement.',
        ],
      },
      {
        heading: 'Spending requests',
        paragraphs: [
          'When an agent needs to spend funds, it submits a structured request. The request is evaluated against the agent identity, treasury state and assigned policy.',
          'The decision can be approval, rejection or a requirement for additional review.',
        ],
      },
    ],
    example: `{
  "agentId": "agent_001",
  "treasuryId": "treasury_001",
  "amount": 25,
  "currency": "USDC",
  "purpose": "Compute services"
}`,
  },

  {
    id: 'policies',
    title: 'Spending Policies',
    description:
      'Define the rules that govern AI-powered treasury spending.',
    group: 'Core Concepts',
    tab: 'Documentation',
    sections: [
      {
        heading: 'Policy overview',
        paragraphs: [
          'A spending policy defines the conditions under which an AI agent may request treasury funds.',
          'Policies are intended to provide predictable financial boundaries without requiring a human to review every routine request.',
        ],
      },
      {
        heading: 'Policy rules',
        paragraphs: [
          'A policy can combine multiple conditions. A request must satisfy the applicable conditions before it is eligible for automatic approval.',
        ],
        bullets: [
          'Maximum amount per transaction.',
          'Total spending budget.',
          'Allowed spending categories.',
          'Approval thresholds.',
          'Agent-specific permissions.',
        ],
      },
      {
        heading: 'Policy evaluation',
        paragraphs: [
          'When a request is submitted, the policy engine checks the request against the rules assigned to the agent.',
          'For example, a policy may automatically approve requests below 50 USDC while requiring human review for larger requests.',
        ],
      },
      {
        heading: 'Decision outcomes',
        paragraphs: [
          'An approved request satisfies the applicable policy. A rejected request violates a rule. A request requiring review must receive the necessary authorization before execution.',
        ],
      },
    ],
    example: `{
  "policyId": "policy_001",
  "maxPerRequest": 50,
  "currency": "USDC",
  "requiresApprovalAbove": 50
}`,
  },

  {
    id: 'privacy',
    title: 'Confidentiality',
    description:
      'Explore the privacy goals of the Pactora treasury architecture.',
    group: 'Core Concepts',
    tab: 'Documentation',
    sections: [
      {
        heading: 'Confidential treasury operations',
        paragraphs: [
          'Financial information can reveal sensitive business activity. Pactora is designed with the goal of limiting unnecessary exposure of treasury information while preserving spending control.',
          'Confidentiality should be considered throughout the request, evaluation and transaction lifecycle.',
        ],
      },
      {
        heading: 'Sensitive information',
        paragraphs: [
          'Treasury operations may involve information that should not be publicly accessible.',
        ],
        bullets: [
          'Treasury balances.',
          'Spending amounts.',
          'Agent activity.',
          'Business spending purposes.',
          'Internal policy configuration.',
        ],
      },
      {
        heading: 'Controlled access',
        paragraphs: [
          'The intended access model separates treasury owners, authorized operators and AI agents. Each participant should have access only to the information necessary for their role.',
        ],
      },
      {
        heading: 'Privacy boundaries',
        paragraphs: [
          'The exact confidentiality guarantees depend on the final backend, storage and transaction implementation.',
          'This documentation does not imply that all transactions or treasury balances are private by default. Those guarantees must be established by the implemented protocol.',
        ],
      },
    ],
    example: `Treasury Owner
      |
      v
Access Permissions
      |
      v
Authorized Operations
      |
      v
Confidential Data Layer`,
  },

  {
    id: 'api-overview',
    title: 'API Overview',
    description:
      'Explore the proposed API structure for integrating applications with Pactora.',
    group: 'Getting Started',
    tab: 'API Reference',
    sections: [
      {
        heading: 'API introduction',
        paragraphs: [
          'The proposed Pactora API provides a structured interface for treasury management, agent registration and spending policy operations.',
          'The endpoints shown in this reference are illustrative and are not a live API contract.',
        ],
      },
      {
        heading: 'Base URL',
        paragraphs: [
          'A production base URL will be provided when the backend API is available. The examples use a placeholder domain.',
        ],
      },
      {
        heading: 'Authentication',
        paragraphs: [
          'The proposed API uses authenticated requests. The examples demonstrate a bearer token header, but the final authentication mechanism must be confirmed by the backend implementation.',
        ],
      },
      {
        heading: 'Response format',
        paragraphs: [
          'The proposed API returns structured JSON responses containing resource data or an error description.',
        ],
      },
    ],
    example: `https://api.example.com/v1`,
    response: `{
  "status": "success",
  "data": {}
}`,
  },

  {
    id: 'treasury-api',
    title: 'Get Treasury',
    description:
      'Retrieve information about a specific treasury workspace.',
    group: 'Treasury Routes',
    tab: 'API Reference',
    endpoint: 'GET /v1/treasuries/{id}',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'This proposed endpoint retrieves the details of a treasury identified by its unique ID.',
          'The requesting application must have permission to access the specified treasury.',
        ],
      },
      {
        heading: 'Path parameters',
        paragraphs: [
          'The request requires a treasury identifier.',
        ],
        bullets: [
          'id (string, required): the unique treasury identifier.',
        ],
      },
      {
        heading: 'Authorization',
        paragraphs: [
          'The example request includes a bearer token. The backend must validate the caller and their access to the requested treasury.',
        ],
      },
      {
        heading: 'Response',
        paragraphs: [
          'A successful response returns the treasury identifier, name, status and currency.',
        ],
      },
      {
        heading: 'Possible errors',
        paragraphs: [
          'An invalid credential, missing permission or unknown treasury identifier may result in an error.',
        ],
      },
    ],
    example: `curl --request GET \\
  --url https://api.example.com/v1/treasuries/treasury_001 \\
  --header "Authorization: Bearer YOUR_TOKEN"`,
    response: `{
  "id": "treasury_001",
  "name": "Operations Treasury",
  "status": "active",
  "currency": "USDC"
}`,
  },

  {
    id: 'agent-api',
    title: 'Get Agents',
    description:
      'List the AI agents associated with a treasury.',
    group: 'Agent Routes',
    tab: 'API Reference',
    endpoint: 'GET /v1/agents',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'This proposed endpoint returns agents that the authenticated caller is authorized to view.',
          'Agent records provide information about their treasury association, status and assigned policy.',
        ],
      },
      {
        heading: 'Query parameters',
        paragraphs: [
          'The treasury identifier can be used to filter the returned agents.',
        ],
        bullets: [
          'treasuryId (string): filter agents by treasury.',
        ],
      },
      {
        heading: 'Response',
        paragraphs: [
          'The response contains a list of agent records. Each record identifies the agent and its assigned policy.',
        ],
      },
    ],
    example: `curl --request GET \\
  --url "https://api.example.com/v1/agents?treasuryId=treasury_001" \\
  --header "Authorization: Bearer YOUR_TOKEN"`,
    response: `{
  "data": [
    {
      "id": "agent_001",
      "name": "Compute Agent",
      "status": "active",
      "policyId": "policy_001"
    }
  ]
}`,
  },

  {
    id: 'request-api',
    title: 'Create Request',
    description:
      'Submit a proposed spending request for policy evaluation.',
    group: 'Spending Routes',
    tab: 'API Reference',
    endpoint: 'POST /v1/spending-requests',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'This proposed endpoint accepts a spending request from an authorized agent.',
          'Submitting a request does not guarantee that funds will be released. The request must first pass the applicable policy checks.',
        ],
      },
      {
        heading: 'Request body',
        paragraphs: [
          'The request body identifies the agent, treasury and intended spending operation.',
        ],
        bullets: [
          'agentId (string): requesting agent.',
          'treasuryId (string): target treasury.',
          'amount (number): requested amount.',
          'currency (string): asset denomination.',
          'purpose (string): reason for spending.',
        ],
      },
      {
        heading: 'Evaluation',
        paragraphs: [
          'The backend should validate the request and evaluate the assigned policy. The resulting status indicates whether the request is approved, rejected or awaiting review.',
        ],
      },
    ],
    example: `curl --request POST \\
  --url https://api.example.com/v1/spending-requests \\
  --header "Authorization: Bearer YOUR_TOKEN" \\
  --header "Content-Type: application/json" \\
  --data '{
    "agentId": "agent_001",
    "treasuryId": "treasury_001",
    "amount": 25,
    "currency": "USDC",
    "purpose": "Compute services"
  }'`,
    response: `{
  "id": "request_001",
  "status": "approved",
  "amount": 25,
  "currency": "USDC"
}`,
  },

  {
    id: 'treasury-manager',
    title: 'Treasury Manager',
    description:
      'The architectural component responsible for treasury resources.',
    group: 'Platform Architecture',
    tab: 'Components',
    sections: [
      {
        heading: 'Responsibility',
        paragraphs: [
          'The Treasury Manager is a proposed architectural component responsible for organizing treasury resources and maintaining their operational state.',
        ],
        bullets: [
          'Manage treasury records.',
          'Track fund allocation.',
          'Associate agents and policies.',
          'Provide treasury state to other components.',
        ],
      },
      {
        heading: 'Component interaction',
        paragraphs: [
          'The Treasury Manager provides the context required by the Policy Engine to evaluate spending requests.',
          'It should not treat an agent request as authorization to release funds.',
        ],
      },
    ],
    example: `Treasury Manager
   |
   +-- Treasury Records
   +-- Fund Allocation
   +-- Agent Associations
   +-- Policy Associations`,
  },

  {
    id: 'policy-engine',
    title: 'Policy Engine',
    description:
      'Understand the proposed policy evaluation component.',
    group: 'Platform Architecture',
    tab: 'Components',
    sections: [
      {
        heading: 'Responsibility',
        paragraphs: [
          'The Policy Engine evaluates spending requests against configured rules. It acts as a decision layer between an agent and treasury execution.',
        ],
      },
      {
        heading: 'Evaluation process',
        paragraphs: [
          'Each request is evaluated using the agent identity, assigned policy and relevant treasury state.',
        ],
        steps: [
          'Validate the spending request.',
          'Identify the assigned policy.',
          'Check the agent permissions.',
          'Evaluate the spending limits.',
          'Determine whether approval is required.',
          'Return a decision.',
        ],
      },
      {
        heading: 'Decision enforcement',
        paragraphs: [
          'A policy decision must be enforced by the execution layer. A rejected request must not result in a treasury payment.',
        ],
      },
    ],
    example: `Request
   |
   v
Validate
   |
   v
Evaluate Policy
   |
   +-- Approved
   +-- Rejected
   +-- Review Required`,
  },

  {
    id: 'agent-manager',
    title: 'Agent Manager',
    description:
      'Manage agent identities and their assigned permissions.',
    group: 'Platform Architecture',
    tab: 'Components',
    sections: [
      {
        heading: 'Responsibility',
        paragraphs: [
          'The Agent Manager is intended to maintain agent registrations and their relationships with treasury workspaces.',
        ],
        bullets: [
          'Register agents.',
          'Maintain agent status.',
          'Associate spending policies.',
          'Manage assigned permissions.',
        ],
      },
      {
        heading: 'Agent lifecycle',
        paragraphs: [
          'An agent may be registered, configured, activated and disabled. Disabled agents should not be permitted to initiate new spending operations.',
        ],
      },
    ],
    example: `Agent Registration
       |
       v
Permission Assignment
       |
       v
Agent Activation
       |
       v
Spending Requests`,
  },

  {
    id: 'javascript',
    title: 'JavaScript',
    description:
      'Illustrative JavaScript integration for the proposed Pactora API.',
    group: 'Developer Libraries',
    tab: 'Libraries',
    sections: [
      {
        heading: 'Integration overview',
        paragraphs: [
          'JavaScript applications could integrate with Pactora using standard HTTP requests. The following example demonstrates the proposed request format using fetch.',
          'This is an illustrative integration, not an official published SDK.',
        ],
      },
      {
        heading: 'Retrieve a treasury',
        paragraphs: [
          'Send an authenticated GET request to the treasury endpoint. Replace the placeholder URL and token when a backend becomes available.',
        ],
      },
      {
        heading: 'Handle the response',
        paragraphs: [
          'Check the HTTP response status before reading the JSON body. Authentication credentials should remain on a trusted server rather than being embedded in public frontend code.',
        ],
      },
    ],
    example: `const response = await fetch(
  "https://api.example.com/v1/treasuries/treasury_001",
  {
    headers: {
      Authorization: "Bearer YOUR_TOKEN"
    }
  }
);

if (!response.ok) {
  throw new Error("Request failed");
}

const treasury = await response.json();
console.log(treasury);`,
    response: `{
  "id": "treasury_001",
  "name": "Operations Treasury",
  "status": "active",
  "currency": "USDC"
}`,
  },

  {
    id: 'python',
    title: 'Python',
    description:
      'Illustrative Python integration for the proposed Pactora API.',
    group: 'Developer Libraries',
    tab: 'Libraries',
    sections: [
      {
        heading: 'Integration overview',
        paragraphs: [
          'Python applications could use an HTTP client to interact with the proposed Pactora API.',
          'The example uses the requests package. It does not represent an official Pactora Python SDK.',
        ],
      },
      {
        heading: 'Install the HTTP client',
        paragraphs: [
          'Install the requests package in your Python environment before running the example.',
        ],
      },
      {
        heading: 'Retrieve a treasury',
        paragraphs: [
          'Make an authenticated GET request and validate the response status before processing the returned JSON.',
        ],
      },
    ],
    example: `import requests

response = requests.get(
    "https://api.example.com/v1/treasuries/treasury_001",
    headers={
        "Authorization": "Bearer YOUR_TOKEN"
    },
    timeout=30
)

response.raise_for_status()

treasury = response.json()
print(treasury)`,
    response: `{
  "id": "treasury_001",
  "name": "Operations Treasury",
  "status": "active",
  "currency": "USDC"
}`,
  },
]

const languages = ['cURL', 'JavaScript', 'Python'] as const

type Language = (typeof languages)[number]

function getApiExample(
  endpoint: string,
  language: Language
): string {
  const [method, path] = endpoint.split(' ')

  const url = `https://api.example.com${path.replace(
    '{id}',
    'treasury_001'
  )}`

  const body = {
    agentId: 'agent_001',
    treasuryId: 'treasury_001',
    amount: 25,
    currency: 'USDC',
    purpose: 'Compute services',
  }

  const hasBody = method === 'POST'

  if (language === 'JavaScript') {
    return `const response = await fetch(
  "${url}",
  {
    method: "${method}",
    headers: {
      Authorization: "Bearer YOUR_TOKEN",
      "Content-Type": "application/json"
    }${hasBody ? `,
    body: JSON.stringify(${JSON.stringify(body, null, 2)})` : ''}
  }
);

if (!response.ok) {
  throw new Error("Request failed");
}

const data = await response.json();`
  }

  if (language === 'Python') {
    return `import requests

response = requests.${method.toLowerCase()}(
    "${url}",
    headers={
        "Authorization": "Bearer YOUR_TOKEN"
    }${hasBody ? `,
    json=${JSON.stringify(body, null, 4)}` : ''},
    timeout=30
)

response.raise_for_status()
print(response.json())`
  }

  return `curl --request ${method} \\
  --url "${url}" \\
  --header "Authorization: Bearer YOUR_TOKEN"${hasBody ? ` \\
  --header "Content-Type: application/json" \\
  --data '${JSON.stringify(body, null, 2)}'` : ''}`
}

function DocsPage() {
  const [activeId, setActiveId] = useState('introduction')
  const [activeTab, setActiveTab] = useState('Documentation')
  const [language, setLanguage] = useState<Language>('cURL')

  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [collapsed, setCollapsed] = useState<string[]>([])

  const current =
    docs.find((doc) => doc.id === activeId) ?? docs[0]

  const visibleDocs = docs.filter(
    (doc) => doc.tab === activeTab
  )

  const groups = [
    ...new Set(visibleDocs.map((doc) => doc.group)),
  ]

  const currentIndex = visibleDocs.findIndex(
    (doc) => doc.id === activeId
  )

  const results = docs.filter((doc) => {
    const content = [
      doc.title,
      doc.description,
      doc.group,
      ...doc.sections.map((section) => section.heading),
    ]
      .join(' ')
      .toLowerCase()

    return content.includes(search.trim().toLowerCase())
  })

  const displayedCode = current.endpoint
    ? getApiExample(current.endpoint, language)
    : current.example ?? ''

  const selectDoc = (doc: DocPage) => {
    setActiveId(doc.id)
    setActiveTab(doc.tab)
    setSearch('')
    setSearchOpen(false)
    setMenuOpen(false)
    setCopied(false)

    setCollapsed((previous) =>
      previous.filter((group) => group !== doc.group)
    )

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const selectTab = (tab: string) => {
    const first = docs.find((doc) => doc.tab === tab)

    if (first) {
      selectDoc(first)
    }
  }

  const toggleGroup = (group: string) => {
    setCollapsed((previous) =>
      previous.includes(group)
        ? previous.filter((item) => item !== group)
        : [...previous, group]
    )
  }

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(displayedCode)
      setCopied(true)

      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault()
        setSearchOpen(true)
      }

      if (event.key === 'Escape') {
        setSearchOpen(false)
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('keydown', handleKey)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#EDEDED]">

      {/* Mobile overlay */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          w-[260px] overflow-y-auto
          border-r border-white/10
          bg-[#101113]
          transition-transform duration-300
          lg:translate-x-0
          ${menuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-white/10 bg-[#101113] px-5">
          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <img
              src={logo}
              alt="Pactora"
              className="h-9 w-9 object-contain"
            />

            <span className="text-xl font-bold tracking-tight">
              Pactora
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="text-white/60 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-6">
          <div className="mb-6 flex items-center gap-2 px-3 text-xs font-semibold uppercase tracking-widest text-white/40">
            <BookOpen size={15} />
            {activeTab}
          </div>

          {groups.map((group) => (
            <div key={group} className="mb-5">
              <button
                type="button"
                onClick={() => toggleGroup(group)}
                className="flex w-full items-center justify-between px-3 py-2 text-sm font-semibold text-white/80"
              >
                {group}

                {collapsed.includes(group) ? (
                  <ChevronRight size={15} />
                ) : (
                  <ChevronDown size={15} />
                )}
              </button>

              {!collapsed.includes(group) && (
                <div className="mt-1 space-y-1">
                  {visibleDocs
                    .filter((doc) => doc.group === group)
                    .map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => selectDoc(doc)}
                        className={`
                          flex w-full items-center gap-3
                          rounded-lg px-3 py-2.5
                          text-left text-sm
                          transition-colors
                          ${
                            activeId === doc.id
                              ? 'bg-[#F0B90B]/10 text-[#F0B90B]'
                              : 'text-white/55 hover:bg-white/5 hover:text-white'
                          }
                        `}
                      >
                        {doc.endpoint ? (
                          <span className="text-[10px] font-bold text-[#F0B90B]">
                            {doc.endpoint.split(' ')[0]}
                          </span>
                        ) : (
                          <FileText size={15} />
                        )}

                        {doc.title}
                      </button>
                    ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* RIGHT WORKSPACE */}
      <div className="lg:ml-[260px]">

        {/* TOP NAVIGATION */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0C0E]/95 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-4 px-5 md:px-8">

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open documentation menu"
              className="lg:hidden"
            >
              <Menu size={22} />
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex max-w-md flex-1 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-left text-sm text-white/40 transition hover:border-[#F0B90B]/40"
            >
              <Search size={16} />

              <span>Search documentation...</span>

              <span className="ml-auto hidden rounded border border-white/10 px-1.5 py-0.5 text-xs sm:block">
                Ctrl K
              </span>
            </button>

            <Link
              to="/"
              className="ml-auto flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-white/70 transition hover:border-[#F0B90B] hover:text-[#F0B90B]"
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">
                Back to home
              </span>
            </Link>
          </div>

          {/* DOCUMENTATION TABS */}
          <nav className="flex gap-6 overflow-x-auto px-5 md:px-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => selectTab(tab)}
                className={`
                  shrink-0 border-b-2 pb-3 pt-3
                  text-sm transition-colors
                  ${
                    activeTab === tab
                      ? 'border-[#F0B90B] font-semibold text-[#F0B90B]'
                      : 'border-transparent text-white/50 hover:text-white'
                  }
                `}
              >
                {tab}
              </button>
            ))}
          </nav>
        </header>

        {/* MAIN DOCUMENTATION */}
        <main className="mx-auto max-w-[1600px] px-5 py-10 md:px-10 lg:px-12">

          <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_340px]">

            {/* ARTICLE */}
            <motion.article
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="min-w-0"
            >
              {/* Breadcrumb */}
              <div className="mb-6 flex items-center gap-2 text-sm text-white/45">
                <span>{current.group}</span>
                <ChevronRight size={14} />
                <span className="text-[#F0B90B]">
                  {current.title}
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                {current.title}
              </h1>

              <p className="mt-4 text-lg leading-8 text-white/60">
                {current.description}
              </p>

              {/* API endpoint */}
              {current.endpoint && (
                <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#111216] p-4">
                  <span className="rounded bg-[#F0B90B]/10 px-2 py-1 text-xs font-bold text-[#F0B90B]">
                    {current.endpoint.split(' ')[0]}
                  </span>

                  <code className="break-all text-sm text-white/80">
                    {current.endpoint.split(' ')[1]}
                  </code>
                </div>
              )}

              {/* Development notice */}
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#F0B90B]/20 bg-[#F0B90B]/5 p-4">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-[#F0B90B]"
                />

                <p className="text-sm leading-6 text-white/65">
                  {activeTab === 'API Reference' ||
                  activeTab === 'Libraries'
                    ? 'Developer preview: API endpoints and integration examples are proposed and require backend implementation.'
                    : 'Platform documentation: this guide describes the intended Pactora architecture and workflow.'}
                </p>
              </div>

              <div className="my-8 h-px bg-white/10" />

              {/* DETAILED CONTENT */}
              <div className="space-y-10">
                {current.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="mb-4 text-2xl font-semibold tracking-tight">
                      {section.heading}
                    </h2>

                    <div className="space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-[15px] leading-8 text-white/70"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.bullets && (
                      <ul className="mt-5 space-y-3">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-[15px] leading-7 text-white/70"
                          >
                            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F0B90B]" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.steps && (
                      <div className="mt-6 space-y-4">
                        {section.steps.map((step, index) => (
                          <div
                            key={step}
                            className="flex items-start gap-4"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F0B90B]/30 bg-[#F0B90B]/10 text-sm font-semibold text-[#F0B90B]">
                              {index + 1}
                            </span>

                            <p className="pt-1 text-[15px] leading-7 text-white/70">
                              {step}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* PREVIOUS / NEXT */}
              <div className="mt-12 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">

                {currentIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() =>
                      selectDoc(visibleDocs[currentIndex - 1])
                    }
                    className="rounded-xl border border-white/10 p-4 text-left transition hover:border-[#F0B90B]/50"
                  >
                    <div className="mb-2 flex items-center gap-2 text-xs text-white/40">
                      <ArrowLeft size={14} />
                      Previous
                    </div>

                    <span className="text-sm font-medium text-white">
                      {visibleDocs[currentIndex - 1].title}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {currentIndex < visibleDocs.length - 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      selectDoc(visibleDocs[currentIndex + 1])
                    }
                    className="rounded-xl border border-white/10 p-4 text-right transition hover:border-[#F0B90B]/50"
                  >
                    <div className="mb-2 flex items-center justify-end gap-2 text-xs text-white/40">
                      Next
                      <ArrowRight size={14} />
                    </div>

                    <span className="text-sm font-medium text-[#F0B90B]">
                      {visibleDocs[currentIndex + 1].title}
                    </span>
                  </button>
                )}
              </div>
            </motion.article>

            {/* RIGHT EXAMPLE PANEL */}
            <aside className="min-w-0 space-y-5 xl:sticky xl:top-36">

              {displayedCode && (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111216]">

                  <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">

                    {current.endpoint ? (
                      <div className="flex gap-3">
                        {languages.map((lang) => (
                          <button
                            key={lang}
                            type="button"
                            onClick={() => {
                              setLanguage(lang)
                              setCopied(false)
                            }}
                            className={`
                              text-xs transition-colors
                              ${
                                language === lang
                                  ? 'font-semibold text-[#F0B90B]'
                                  : 'text-white/50 hover:text-white'
                              }
                            `}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span className="text-sm font-medium text-white/80">
                        {activeTab === 'Components' ||
                        current.id === 'introduction' ||
                        current.id === 'quickstart' ||
                        current.id === 'privacy'
                          ? 'Architecture'
                          : 'Example'}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={copyCode}
                      aria-label="Copy example"
                      className="shrink-0 text-white/45 transition hover:text-[#F0B90B]"
                    >
                      {copied ? (
                        <Check size={16} />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                  </div>

                  <pre className="overflow-x-auto p-4 text-xs leading-6 text-[#F0B90B]">
                    <code>{displayedCode}</code>
                  </pre>
                </div>
              )}

              {current.response && (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111216]">
                  <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                    <span className="text-sm font-medium text-white/80">
                      Example response
                    </span>

                    <span className="ml-auto rounded bg-[#F0B90B]/10 px-2 py-1 text-xs text-[#F0B90B]">
                      200
                    </span>
                  </div>

                  <pre className="overflow-x-auto p-4 text-xs leading-6 text-white/75">
                    <code>{current.response}</code>
                  </pre>
                </div>
              )}

              {current.id === 'introduction' && (
                <div className="rounded-xl border border-white/10 bg-[#111216] p-5">
                  <h3 className="mb-4 font-semibold text-white">
                    Explore Pactora
                  </h3>

                  {docs
                    .filter((doc) =>
                      ['quickstart', 'treasury', 'agents', 'policies'].includes(doc.id)
                    )
                    .map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => selectDoc(doc)}
                        className="flex w-full items-center justify-between border-b border-white/5 py-3 text-left text-sm text-white/60 transition last:border-0 hover:text-[#F0B90B]"
                      >
                        {doc.title}
                        <ChevronRight size={15} />
                      </button>
                    ))}
                </div>
              )}

            </aside>
          </div>
        </main>
      </div>

      {/* SEARCH MODAL */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-[15vh] backdrop-blur-sm"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Search documentation"
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#141519] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 p-4">
                <Search
                  size={20}
                  className="text-[#F0B90B]"
                />

                <input
                  autoFocus
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search documentation..."
                  className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-white/40"
                />

                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="text-white/50"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {results.length === 0 ? (
                  <p className="p-4 text-sm text-white/50">
                    No matching documentation.
                  </p>
                ) : (
                  results.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => selectDoc(doc)}
                      className="flex w-full items-center gap-3 rounded-lg p-3 text-left hover:bg-white/5"
                    >
                      <BookOpen
                        size={17}
                        className="shrink-0 text-[#F0B90B]"
                      />

                      <div>
                        <p className="text-sm text-white">
                          {doc.title}
                        </p>

                        <p className="text-xs text-white/40">
                          {doc.tab} / {doc.group}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default DocsPage