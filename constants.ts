import { Case, User, CaseStatus, Conversation, ChatMessage, KnowledgeArticle, Task, TaskStatus } from './types';

export const USERS: { [key: string]: User } = {
  'user-1': { id: 'user-1', name: 'Alice', avatarUrl: 'https://i.pravatar.cc/150?u=alice' },
  'user-2': { id: 'user-2', name: 'Bob', avatarUrl: 'https://i.pravatar.cc/150?u=bob' },
  'user-3': { id: 'user-3', name: 'Charlie', avatarUrl: 'https://i.pravatar.cc/150?u=charlie' },
};

export const MOCK_CASES: Case[] = [
  {
    id: 'CASE-001',
    title: 'Network Outage at Downtown Office',
    customer: 'Innovate Corp',
    location: '123 Main St, Metropolis',
    status: CaseStatus.IN_PROGRESS,
    description: 'The entire downtown office has lost network connectivity. Suspected router failure. Main switch shows no link lights for the primary uplink.',
    assignedTo: ['user-1', 'user-2'],
    log: [
      { id: 'log-1', userId: 'user-1', timestamp: '2024-07-30T09:05:00Z', text: 'On site. Main router is unresponsive.' },
      { id: 'log-2', userId: 'user-2', timestamp: '2024-07-30T09:15:00Z', text: 'Checking power distribution unit. All outlets seem to be providing power.' },
      { id: 'log-3', userId: 'user-1', timestamp: '2024-07-30T09:22:00Z', text: 'Attempted a hard reboot of the Cisco router, no change. I think the power supply is fried.' },
    ],
  },
  {
    id: 'CASE-002',
    title: 'Server Room Temperature Alert',
    customer: 'DataStream Solutions',
    location: '456 Tech Park Ave, Silicon Valley',
    status: CaseStatus.OPEN,
    description: 'Server room AC unit is reporting a malfunction. Room temperature has risen to 85°F. Need immediate attention to prevent hardware damage.',
    assignedTo: ['user-3'],
    log: [
       { id: 'log-4', userId: 'user-3', timestamp: '2024-07-30T10:01:00Z', text: 'Dispatched. ETA 20 minutes.' },
    ],
  },
    {
    id: 'CASE-003',
    title: 'POS System Offline',
    customer: 'Global Retail Inc.',
    location: '789 Market St, Commerce City',
    status: CaseStatus.RESOLVED,
    description: 'Point of Sale terminal #4 is not connecting to the network. All other terminals are working fine.',
    assignedTo: ['user-2'],
    log: [
       { id: 'log-5', userId: 'user-2', timestamp: '2024-07-29T14:30:00Z', text: 'On site. Checked ethernet cable, it seems to be damaged.' },
       { id: 'log-6', userId: 'user-2', timestamp: '2024-07-29T14:45:00Z', text: 'Replaced patch cable. Terminal is back online. Resolving case.' },
    ],
  },
];

// Mock Data for Chat
export const MOCK_CONVERSATIONS: Conversation[] = [
  { id: 'conv-1', name: 'Case CASE-001 Discussion', participants: ['user-1', 'user-2'], isGroup: true },
  { id: 'conv-2', participants: ['user-1', 'user-3'], isGroup: false },
  { id: 'conv-3', name: 'General Tech Talk', participants: ['user-1', 'user-2', 'user-3'], isGroup: true },
];

export const MOCK_MESSAGES: { [key: string]: ChatMessage[] } = {
  'conv-1': [
    { id: 'msg-1', conversationId: 'conv-1', senderId: 'user-2', text: 'Alice, I\'m at the site now. The main router is completely dead.', timestamp: '2024-07-30T09:04:00Z' },
    { id: 'msg-2', conversationId: 'conv-1', senderId: 'user-1', text: 'Roger that, Bob. I\'m bringing a replacement PSU from storage. ETA 15 mins.', timestamp: '2024-07-30T09:06:00Z' },
  ],
  'conv-2': [
    { id: 'msg-3', conversationId: 'conv-2', senderId: 'user-3', text: 'Hey, quick question about the firewall config for DataStream.', timestamp: '2024-07-30T11:00:00Z' },
  ],
  'conv-3': [],
};

// Mock Data for Knowledge Base
export const MOCK_KB_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'KB-001',
    title: 'Standard Router Reset Procedure',
    authorId: 'user-1',
    lastModified: '2024-07-28T10:00:00Z',
    tags: ['networking', 'router', 'cisco'],
    content: `
Follow these steps to perform a factory reset on Cisco 2900 series routers:
1.  Disconnect the power cable.
2.  Press and hold the 'Reset' button on the back panel.
3.  While holding the button, reconnect the power cable.
4.  Continue holding the button for 10-15 seconds until the system light flashes amber.
5.  Release the button. The router will reboot with factory default settings.
`,
  },
  {
    id: 'KB-002',
    title: 'Troubleshooting POS Terminal Network Connectivity',
    authorId: 'user-2',
    lastModified: '2024-07-29T15:00:00Z',
    tags: ['pos', 'networking', 'retail'],
    content: `
If a Point-of-Sale terminal is offline, perform the following checks:
- **Physical Layer:** Inspect the ethernet cable for damage. Test with a known good cable. Check if the link lights on the terminal's NIC and the switch port are active.
- **IP Configuration:** Access the terminal's network settings. Ensure it has a valid IP address (either static or DHCP). Try pinging the gateway.
- **Firewall:** Check if any local or network firewalls are blocking traffic for the POS application's specific ports.
`,
  },
];

// Mock Data for Tasks
export const MOCK_TASKS: Task[] = [
    { id: 'task-1', title: 'Replace PSU for CASE-001', description: 'Source a compatible Power Supply Unit for the Cisco 2900 router.', status: TaskStatus.IN_PROGRESS, assigneeId: 'user-1', dueDate: '2024-07-31' },
    { id: 'task-2', title: 'Perform server room AC maintenance', description: 'The AC unit for DataStream needs a filter change and coolant check.', status: TaskStatus.PENDING, assigneeId: 'user-3', dueDate: '2024-08-02' },
    { id: 'task-3', title: 'Audit network inventory', description: 'Update the inventory spreadsheet with all active network devices across all client sites.', status: TaskStatus.PENDING, assigneeId: null, dueDate: '2024-08-15' },
    { id: 'task-4', title: 'Document firewall configuration', description: 'Create a new KB article for the standard firewall setup at Global Retail.', status: TaskStatus.COMPLETED, assigneeId: 'user-2', dueDate: '2024-07-28' },
];
